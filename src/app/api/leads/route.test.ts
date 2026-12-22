import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

vi.mock("@/server/openai-ads-capi", () => ({
  scheduleOpenAIAdsLeadEvent: vi.fn(),
}));

const { scheduleOpenAIAdsLeadEvent } = await import("@/server/openai-ads-capi");

const validBody = {
  nome: "Ney Moraes",
  whatsapp: "(48) 98874-5520",
  possuiFiliais: false,
  desejaEmitirNota: true,
  submissionId: "0f3a7377-a54a-4f64-b938-2a4051136b34",
  startedAt: Date.now() - 2_000,
  website: "",
  attribution: {
    utm_source: "google",
  },
};

function request(
  body: unknown,
  options: {
    origin?: string;
    contentType?: string;
    ip?: string;
  } = {},
) {
  return new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: {
      "content-type": options.contentType ?? "application/json",
      origin: options.origin ?? "http://localhost:3000",
      "x-real-ip": options.ip ?? crypto.randomUUID(),
      "user-agent": "Vitest",
    },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.stubEnv("GOOGLE_APPS_SCRIPT_LEAD_URL", "https://example.com/webhook");
  vi.stubEnv("WHATSAPP_NUMBER", "5548988745520");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      ),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("POST /api/leads", () => {
  it("salva antes de retornar o WhatsApp", async () => {
    const response = await POST(request(validBody));
    const result = await response.json();

    expect(response.status).toBe(201);
    expect(result.ok).toBe(true);
    expect(result.whatsappUrl).toContain("https://wa.me/5548988745520");
    expect(fetch).toHaveBeenCalledOnce();

    const [, options] = vi.mocked(fetch).mock.calls[0];
    expect(options?.redirect).toBe("follow");
    expect(options?.headers).toEqual({
      "Content-Type": "text/plain;charset=utf-8",
    });
  });

  it("rejeita origem externa", async () => {
    const response = await POST(
      request(validBody, { origin: "https://attacker.example" }),
    );
    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejeita tipo de conteúdo incorreto", async () => {
    const response = await POST(
      request(validBody, { contentType: "text/plain" }),
    );
    expect(response.status).toBe(415);
  });

  it("retorna erros de validação por campo", async () => {
    const response = await POST(
      request({ ...validBody, nome: "", whatsapp: "123" }),
    );
    const result = await response.json();
    expect(response.status).toBe(400);
    expect(result.errors.nome).toBeTruthy();
    expect(result.errors.whatsapp).toBeTruthy();
  });

  it("bloqueia honeypot e horário de início inválido", async () => {
    const honeypot = await POST(
      request({ ...validBody, website: "https://bot.example" }),
    );
    const invalidStartedAt = await POST(
      request({ ...validBody, startedAt: Date.now() + 2_000 }),
    );
    expect(honeypot.status).toBe(403);
    expect(invalidStartedAt.status).toBe(403);
  });

  it("não aceita HTML de erro como confirmação da planilha", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<html>Login</html>", {
          status: 200,
          headers: { "content-type": "text/html" },
        }),
      ),
    );

    const response = await POST(request(validBody));
    expect(response.status).toBe(502);
  });

  it("diferencia timeout do upstream", async () => {
    const error = new Error("aborted");
    error.name = "AbortError";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));

    const response = await POST(request(validBody));
    const result = await response.json();
    expect(response.status).toBe(504);
    expect(result.code).toBe("UPSTREAM_TIMEOUT");
  });

  it("limita seis envios no mesmo intervalo", async () => {
    const ip = "203.0.113.77";
    const responses = [];
    for (let index = 0; index < 6; index += 1) {
      responses.push(
        await POST(
          request(
            {
              ...validBody,
              submissionId: `0f3a7377-a54a-4f64-b938-2a4051136b3${index}`,
            },
            { ip },
          ),
        ),
      );
    }

    expect(responses.slice(0, 5).every((response) => response.status === 201)).toBe(
      true,
    );
    expect(responses[5].status).toBe(429);
  });

  it("passo 1: cria só com nome e WhatsApp e devolve o submissionId", async () => {
    const submissionId = "6b1f0c1e-3a55-4c3e-9d0b-6f4f3f5a2b10";
    const response = await POST(
      request({
        action: "create",
        nome: "Ney Moraes",
        whatsapp: "(48) 98874-5520",
        submissionId,
        origem: "ad-oficinas-form",
        startedAt: Date.now() - 2_000,
        website: "",
      }),
    );
    const result = await response.json();

    expect(response.status).toBe(201);
    expect(result).toMatchObject({ ok: true, submissionId, leadId: submissionId });

    const whatsappText = decodeURIComponent(
      new URL(result.whatsappUrl).searchParams.get("text") ?? "",
    );
    expect(whatsappText).toContain("Quero testar o sistema grátis");
    expect(whatsappText).toMatch(/Ref: ad-oficinas-form$/);

    const [, options] = vi.mocked(fetch).mock.calls[0];
    const upstream = JSON.parse(String(options?.body));
    expect(upstream).toMatchObject({
      action: "create",
      submission_id: submissionId,
      possui_filiais: "",
      emite_nf: "",
      origem: "ad-oficinas-form",
    });

    // lead_created da CAPI: uma vez, com o mesmo id do Pixel (submissionId).
    expect(scheduleOpenAIAdsLeadEvent).toHaveBeenCalledOnce();
    expect(vi.mocked(scheduleOpenAIAdsLeadEvent).mock.calls[0][0].eventId).toBe(
      submissionId,
    );
  });

  it("usa a origem padrão ad-form no Ref", async () => {
    const response = await POST(request(validBody));
    const result = await response.json();
    expect(decodeURIComponent(result.whatsappUrl)).toContain("Ref: ad-form");
  });

  it("passo 2: atualiza a mesma linha sem disparar novo lead", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, updated: true }), {
          status: 200,
        }),
      ),
    );

    const response = await POST(
      request({
        action: "update",
        submissionId: validBody.submissionId,
        nome: "Ney Moraes",
        origem: "ad-form",
        possuiFiliais: true,
        desejaEmitirNota: true,
      }),
    );
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result.ok).toBe(true);
    expect(result.submissionId).toBe(validBody.submissionId);
    expect(decodeURIComponent(result.whatsappUrl)).toContain(
      "Minha empresa possui filiais e deseja emitir nota fiscal.",
    );

    const [, options] = vi.mocked(fetch).mock.calls[0];
    expect(JSON.parse(String(options?.body))).toMatchObject({
      action: "update",
      submission_id: validBody.submissionId,
      possui_filiais: "Sim",
      emite_nf: "Sim",
    });
    expect(scheduleOpenAIAdsLeadEvent).not.toHaveBeenCalled();
  });

  it("passo 2: falha se o Apps Script não confirmar a atualização", async () => {
    // Apps Script antigo: trata como criação repetida e responde duplicate.
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, duplicate: true }), {
          status: 200,
        }),
      ),
    );

    const response = await POST(
      request({
        action: "update",
        submissionId: validBody.submissionId,
        nome: "Ney Moraes",
        possuiFiliais: false,
      }),
    );
    expect(response.status).toBe(502);
  });

  it("passo 2: valida o corpo antes de chamar a planilha", async () => {
    const response = await POST(
      request({
        action: "update",
        submissionId: "nao-e-uuid",
        nome: "Ney",
        possuiFiliais: true,
      }),
    );
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("passo 2 tem cota própria e não bloqueia depois de 5 criações", async () => {
    const ip = "203.0.113.88";
    for (let index = 0; index < 5; index += 1) {
      await POST(
        request(
          {
            ...validBody,
            submissionId: `1f3a7377-a54a-4f64-b938-2a4051136b3${index}`,
          },
          { ip },
        ),
      );
    }
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, updated: true }), {
          status: 200,
        }),
      ),
    );

    const response = await POST(
      request(
        {
          action: "update",
          submissionId: "1f3a7377-a54a-4f64-b938-2a4051136b30",
          nome: "Ney",
          desejaEmitirNota: false,
        },
        { ip },
      ),
    );
    expect(response.status).toBe(200);
  });

  it("não repassa feedback nem outras operações ao Apps Script", async () => {
    const response = await POST(
      request({
        action: "feedback",
        path: "/ajuda",
        helpful: true,
        comment: "ok",
        createdAt: new Date().toISOString(),
      }),
    );
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });
});
