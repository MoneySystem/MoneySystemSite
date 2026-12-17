import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

const validBody = {
  path: "/ajuda/emitir-nfe",
  helpful: false,
  comment: "Faltou explicar o certificado A1.",
};

function request(
  body: unknown,
  options: { origin?: string | null; contentType?: string; ip?: string } = {},
) {
  const headers: Record<string, string> = {
    "content-type": options.contentType ?? "application/json",
    "x-real-ip": options.ip ?? crypto.randomUUID(),
  };
  if (options.origin !== null) {
    headers.origin = options.origin ?? "http://localhost:3000";
  }
  return new Request("http://localhost:3000/api/feedback", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function upstreamOk() {
  return Promise.resolve(
    new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "content-type": "application/json" },
    }),
  );
}

beforeEach(() => {
  vi.stubEnv("GOOGLE_APPS_SCRIPT_LEAD_URL", "https://example.com/webhook");
  vi.stubEnv("GOOGLE_APPS_SCRIPT_SECRET", "segredo-de-teste");
  vi.stubEnv("NEXT_PUBLIC_HELP_FEEDBACK", "1");
  vi.stubGlobal("fetch", vi.fn().mockImplementation(upstreamOk));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("POST /api/feedback", () => {
  it("repassa o feedback para o Apps Script com action e segredo", async () => {
    const response = await POST(request(validBody));

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledOnce();

    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toBe("https://example.com/webhook");
    expect(options?.headers).toEqual({
      "Content-Type": "text/plain;charset=utf-8",
    });
    const payload = JSON.parse(String(options?.body));
    expect(payload).toMatchObject({
      action: "feedback",
      path: "/ajuda/emitir-nfe",
      helpful: false,
      comment: "Faltou explicar o certificado A1.",
      secret: "segredo-de-teste",
    });
    expect(Number.isNaN(Date.parse(payload.createdAt))).toBe(false);
  });

  it("aceita feedback positivo sem comentário e artigos de erro", async () => {
    const response = await POST(
      request({ path: "/ajuda/erros/falha-ao-emitir-nfe", helpful: true }),
    );
    expect(response.status).toBe(201);
    const payload = JSON.parse(String(vi.mocked(fetch).mock.calls[0][1]?.body));
    expect(payload.comment).toBe("");
    expect(payload.helpful).toBe(true);
  });

  it("rejeita origem externa", async () => {
    const response = await POST(
      request(validBody, { origin: "https://attacker.example" }),
    );
    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejeita pedido sem origin", async () => {
    const response = await POST(request(validBody, { origin: null }));
    expect(response.status).toBe(403);
  });

  it("rejeita content-type diferente de JSON", async () => {
    const response = await POST(
      request(validBody, { contentType: "text/plain" }),
    );
    expect(response.status).toBe(415);
  });

  it("rejeita JSON inválido", async () => {
    const response = await POST(request("{nao-e-json"));
    expect(response.status).toBe(400);
  });

  it("rejeita comentário com mais de 500 caracteres", async () => {
    const response = await POST(
      request({ ...validBody, comment: "a".repeat(501) }),
    );
    expect(response.status).toBe(400);
    expect((await response.json()).code).toBe("COMMENT_TOO_LONG");
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    ["caminho fora da Ajuda", { ...validBody, path: "/blog/o-que-e-erp" }],
    ["caminho externo", { ...validBody, path: "https://example.com/ajuda/x" }],
    ["helpful que não é booleano", { ...validBody, helpful: "sim" }],
    ["campo inesperado", { ...validBody, email: "a@b.com" }],
    ["corpo que não é objeto", ["/ajuda/emitir-nfe", true]],
  ])("rejeita %s", async (_, body) => {
    const response = await POST(request(body));
    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("neutraliza fórmula de planilha no comentário", async () => {
    await POST(request({ ...validBody, comment: "=HYPERLINK(\"x\")" }));
    const payload = JSON.parse(String(vi.mocked(fetch).mock.calls[0][1]?.body));
    expect(payload.comment.startsWith("'")).toBe(true);
  });

  it("limita pedidos repetidos do mesmo IP", async () => {
    const ip = crypto.randomUUID();
    const statuses: number[] = [];
    for (let index = 0; index < 21; index += 1) {
      statuses.push((await POST(request(validBody, { ip }))).status);
    }
    expect(statuses.slice(0, 20).every((status) => status === 201)).toBe(true);
    expect(statuses[20]).toBe(429);
  });

  it("responde 503 sem a URL do Apps Script", async () => {
    vi.stubEnv("GOOGLE_APPS_SCRIPT_LEAD_URL", "");
    const response = await POST(request(validBody));
    expect(response.status).toBe(503);
  });

  it("responde 502 quando o Apps Script recusa", async () => {
    vi.mocked(fetch).mockImplementationOnce(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: false, error: "unauthorized" }), {
          status: 200,
        }),
      ),
    );
    const response = await POST(request(validBody));
    expect(response.status).toBe(502);
  });

  it("fica desligado sem NEXT_PUBLIC_HELP_FEEDBACK=1", async () => {
    vi.stubEnv("NEXT_PUBLIC_HELP_FEEDBACK", "");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const response = await POST(
      new Request("https://moneysystem.com.br/api/feedback", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "https://moneysystem.com.br" },
        body: JSON.stringify({ path: "/ajuda/emitir-nfe", helpful: true }),
      }),
    );
    expect(response.status).toBe(503);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
