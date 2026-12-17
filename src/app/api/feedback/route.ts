import { createHash } from "node:crypto";

import { SITE_URL } from "@/lib/site";

import { validateFeedbackInput } from "./validate";

/**
 * "Isto ajudou?" da Central de Ajuda. Valida e repassa para o mesmo Apps Script
 * dos leads (`action: "feedback"`, aba "Feedback" da planilha).
 */

const MAX_BODY_SIZE = 4_096;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestBuckets = new Map<string, number[]>();

function json(body: Record<string, unknown>, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0", ...headers },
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

function isRateLimited(request: Request) {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const key = createHash("sha256")
    .update(`feedback:${ip}:${process.env.GOOGLE_APPS_SCRIPT_SECRET ?? "local"}`)
    .digest("hex");
  const now = Date.now();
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
      if (timestamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        requestBuckets.delete(bucketKey);
      }
    }
  }

  return false;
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

  const validation = validateFeedbackInput(parsedBody);
  if (!validation.ok) {
    return json({ ok: false, code: validation.code }, 400);
  }

  if (isRateLimited(request)) {
    return json({ ok: false, code: "RATE_LIMITED" }, 429, { "Retry-After": "600" });
  }

  // Desligado até o Code.gs com a ação "feedback" estar implantado; o script antigo gravaria
  // a resposta como uma linha na aba de leads. Ligar com NEXT_PUBLIC_HELP_FEEDBACK=1.
  if (process.env.NEXT_PUBLIC_HELP_FEEDBACK !== "1") {
    return json({ ok: false, code: "SERVICE_UNAVAILABLE" }, 503);
  }

  const upstreamUrl = process.env.GOOGLE_APPS_SCRIPT_LEAD_URL;
  if (!upstreamUrl) {
    return json({ ok: false, code: "SERVICE_UNAVAILABLE" }, 503);
  }

  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;
  const upstreamPayload = {
    action: "feedback" as const,
    path: validation.data.path,
    helpful: validation.data.helpful,
    comment: validation.data.comment,
    createdAt: new Date().toISOString(),
    ...(secret ? { secret } : {}),
  };

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(upstreamPayload),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    });

    let upstreamResult: { ok?: boolean } | null = null;
    try {
      upstreamResult = JSON.parse(await upstreamResponse.text()) as { ok?: boolean };
    } catch {
      upstreamResult = null;
    }

    if (!upstreamResponse.ok || upstreamResult?.ok !== true) {
      return json({ ok: false, code: "UPSTREAM_ERROR" }, 502);
    }
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    return json(
      { ok: false, code: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_ERROR" },
      isTimeout ? 504 : 502,
    );
  }

  return json({ ok: true }, 201);
}
