import { createHash } from "node:crypto";

import {
  buildLeadUpdateUpstreamPayload,
  buildLeadUpstreamPayload,
  buildLeadWhatsAppMessage,
  getLeadAction,
  type LeadAction,
  validateLeadInput,
  validateLeadUpdateInput,
} from "@/lib/lead";
import { createWhatsAppUrl, SITE_URL } from "@/lib/site";
import { scheduleOpenAIAdsLeadEvent } from "@/server/openai-ads-capi";

const MAX_BODY_SIZE = 4_096;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestBuckets = new Map<string, number[]>();

function json(
  body: Record<string, unknown>,
  status: number,
  headers?: HeadersInit,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      ...headers,
    },
  });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const forwardedHost =
      request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    const allowedHosts = new Set([
      requestUrl.host,
      forwardedHost,
      new URL(SITE_URL).host,
      process.env.VERCEL_URL,
    ]);

    return (
      (originUrl.protocol === "https:" || originUrl.protocol === "http:") &&
      allowedHosts.has(originUrl.host)
    );
  } catch {
    return false;
  }
}

function getAnonymousClientKey(request: Request) {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  return createHash("sha256")
    .update(`${ip}:${process.env.GOOGLE_APPS_SCRIPT_SECRET ?? "local"}`)
    .digest("hex");
}

// Criação e atualização têm cotas separadas: o passo 2 não consome a cota do passo 1.
function isRateLimited(request: Request, action: LeadAction) {
  const now = Date.now();
  const key = `${action}:${getAnonymousClientKey(request)}`;
  const current = (requestBuckets.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (current.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestBuckets.set(key, current);
    return true;
  }

  current.push(now);
  requestBuckets.set(key, current);

  if (requestBuckets.size > 1_000) {
    for (const [bucketKey, timestamps] of requestBuckets) {
      if (
        timestamps.every(
          (timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS,
        )
      ) {
        requestBuckets.delete(bucketKey);
      }
    }
  }

  return false;
}

type UpstreamResult = { ok?: boolean; updated?: boolean; duplicate?: boolean };

/** Envia ao Apps Script. Devolve o JSON confirmado ou a resposta de erro pronta. */
async function postUpstream(
  upstreamUrl: string,
  payload: Record<string, unknown>,
): Promise<{ ok: true; result: UpstreamResult } | { ok: false; response: Response }> {
  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    });

    const upstreamText = await upstreamResponse.text();
    let upstreamResult: UpstreamResult | null = null;
    try {
      upstreamResult = JSON.parse(upstreamText) as UpstreamResult;
    } catch {
      upstreamResult = null;
    }

    if (!upstreamResponse.ok || upstreamResult?.ok !== true) {
      return {
        ok: false,
        response: json({ ok: false, code: "UPSTREAM_ERROR" }, 502),
      };
    }

    return { ok: true, result: upstreamResult };
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    return {
      ok: false,
      response: json(
        {
          ok: false,
          code: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_ERROR",
        },
        isTimeout ? 504 : 502,
      ),
    };
  }
}

function rateLimitedResponse() {
  return json({ ok: false, code: "RATE_LIMITED" }, 429, {
    "Retry-After": "600",
  });
}

/** Passo 1: grava a linha, agenda o `lead_created` da CAPI e devolve o WhatsApp. */
async function createLead(request: Request, body: unknown) {
  const validation = validateLeadInput(body);
  if (!validation.ok) {
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        errors: validation.errors,
      },
      400,
    );
  }

  const elapsed = Date.now() - (validation.data.startedAt ?? Date.now());
  if (
    validation.data.website ||
    !validation.data.startedAt ||
    elapsed < 0
  ) {
    return json({ ok: false, code: "BOT_DETECTED" }, 403);
  }

  if (isRateLimited(request, "create")) {
    return rateLimitedResponse();
  }

  const upstreamUrl = process.env.GOOGLE_APPS_SCRIPT_LEAD_URL;
  if (!upstreamUrl) {
    return json({ ok: false, code: "SERVICE_UNAVAILABLE" }, 503);
  }

  const upstream = await postUpstream(
    upstreamUrl,
    buildLeadUpstreamPayload(
      validation.data,
      request.headers.get("user-agent") ?? "",
      process.env.GOOGLE_APPS_SCRIPT_SECRET,
    ),
  );
  if (!upstream.ok) return upstream.response;

  const message = buildLeadWhatsAppMessage({
    nome: validation.data.nome,
    possuiFiliais: validation.data.possuiFiliais,
    desejaEmitirNota: validation.data.desejaEmitirNota,
  });

  scheduleOpenAIAdsLeadEvent({
    eventId: validation.data.submissionId,
    name: validation.data.nome,
    phoneNumber: validation.data.whatsappInternational,
    sourceUrl: validation.data.attribution.landing_url,
    requestOrigin: request.headers.get("origin") ?? undefined,
    cookieHeader: request.headers.get("cookie") ?? undefined,
    ipAddress:
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
    userAgent: request.headers.get("user-agent") ?? undefined,
    timestampMs: Date.now(),
  });

  return json(
    {
      ok: true,
      leadId: validation.data.submissionId,
      submissionId: validation.data.submissionId,
      whatsappUrl: createWhatsAppUrl(message, validation.data.origem),
    },
    201,
  );
}

/**
 * Passo 2 (opcional): atualiza a mesma linha pelo `submissionId`. Não dispara
 * eventos de conversão: o lead já foi contado no passo 1.
 */
async function updateLead(request: Request, body: unknown) {
  const validation = validateLeadUpdateInput(body);
  if (!validation.ok) {
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        errors: validation.errors,
      },
      400,
    );
  }

  if (isRateLimited(request, "update")) {
    return rateLimitedResponse();
  }

  const upstreamUrl = process.env.GOOGLE_APPS_SCRIPT_LEAD_URL;
  if (!upstreamUrl) {
    return json({ ok: false, code: "SERVICE_UNAVAILABLE" }, 503);
  }

  const upstream = await postUpstream(
    upstreamUrl,
    buildLeadUpdateUpstreamPayload(
      validation.data,
      process.env.GOOGLE_APPS_SCRIPT_SECRET,
    ),
  );
  if (!upstream.ok) return upstream.response;

  // Um Apps Script sem a operação de atualização responderia como duplicata.
  if (upstream.result.updated !== true) {
    return json({ ok: false, code: "UPSTREAM_ERROR" }, 502);
  }

  const message = buildLeadWhatsAppMessage(validation.data);

  return json(
    {
      ok: true,
      submissionId: validation.data.submissionId,
      whatsappUrl: createWhatsAppUrl(message, validation.data.origem),
    },
    200,
  );
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, code: "FORBIDDEN" }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, code: "UNSUPPORTED_MEDIA_TYPE" }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_SIZE) {
    return json({ ok: false, code: "PAYLOAD_TOO_LARGE" }, 413);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_SIZE) {
    return json({ ok: false, code: "PAYLOAD_TOO_LARGE" }, 413);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, code: "INVALID_JSON" }, 400);
  }

  const action = getLeadAction(parsedBody);
  if (!action) {
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        errors: { form: "Dados inválidos." },
      },
      400,
    );
  }

  return action === "update"
    ? updateLead(request, parsedBody)
    : createLead(request, parsedBody);
}
