import { expect, test } from "./fixtures";

/**
 * /ad grava numa planilha real: este teste só confere a presença do formulário
 * e NUNCA envia. Qualquer chamada à API é abortada por segurança.
 */
test("/ad mostra o formulário de lead (sem enviar)", async ({ page }) => {
  const apiCalls: string[] = [];
  await page.route("**/api/**", (route) => {
    apiCalls.push(`${route.request().method()} ${route.request().url()}`);
    return route.abort("blockedbyclient");
  });

  await page.goto("/ad");

  const form = page.locator("form#lead-form");
  await expect(form).toBeVisible();
  await expect(form.locator('input[name="nome"]')).toBeVisible();
  await expect(form.locator('input[name="whatsapp"]')).toBeVisible();
  await expect(form.locator('button[type="submit"]')).toBeVisible();
  // Campo anti-spam existe e fica fora da vista.
  await expect(form.locator('input[name="website"]')).toBeAttached();

  expect(apiCalls, apiCalls.join("\n")).toEqual([]);
});

/** A API é simulada: nada chega à planilha. */
test("/ad/peliculas-e-ppf envia o passo 1 com origem e UTMs e abre o passo 2", async ({
  page,
}) => {
  const bodies: Record<string, unknown>[] = [];
  await page.route("**/api/**", (route) => {
    if (!route.request().url().endsWith("/api/leads")) return route.abort();
    bodies.push(route.request().postDataJSON());
    return route.fulfill({
      json: {
        ok: true,
        leadId: "teste",
        submissionId: "teste",
        whatsappUrl: "https://wa.me/5500000000000",
      },
    });
  });

  await page.goto("/ad/peliculas-e-ppf?utm_source=teste&utm_campaign=canario");
  const form = page.locator("form#lead-form");
  await form.locator('input[name="nome"]').fill("Pessoa Teste");
  await form.locator('input[name="whatsapp"]').fill("48999990000");
  await form.getByRole("button", { name: "Quero testar grátis" }).click();

  await expect(
    page.getByRole("heading", { name: "Ajude a preparar seu teste" }),
  ).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({
    action: "create",
    origem: "ad-peliculas-e-ppf-form",
    attribution: { utm_source: "teste", utm_campaign: "canario" },
  });
});

/** Quando a gravação falha, o contato segue pelo WhatsApp. Tudo simulado. */
for (const failure of ["503", "rede"] as const) {
  test(`/ad leva ao WhatsApp quando o envio falha (${failure})`, async ({
    page,
  }) => {
    await page.route("**/api/**", (route) =>
      failure === "503"
        ? route.fulfill({
            status: 503,
            json: { ok: false, code: "SERVICE_UNAVAILABLE" },
          })
        : route.abort("failed"),
    );
    await page.route("https://wa.me/**", (route) =>
      route.fulfill({ contentType: "text/html", body: "whatsapp simulado" }),
    );

    await page.goto("/ad");
    const form = page.locator("form#lead-form");
    await form.locator('input[name="nome"]').fill("Pessoa Teste");
    await form.locator('input[name="whatsapp"]').fill("48999990000");
    await form.getByRole("button", { name: "Quero testar grátis" }).click();

    await expect(form.getByRole("alert")).toContainText("abrindo o WhatsApp");
    await expect(
      form.getByRole("link", { name: "Chamar no WhatsApp" }),
    ).toBeVisible();

    await page.waitForURL("https://wa.me/**");
    const url = new URL(page.url());
    expect(url.pathname).toMatch(/^\/\d{12,13}$/);
    expect(url.searchParams.get("text")).toContain("Sou Pessoa Teste.");
    expect(url.searchParams.get("text")).toMatch(/Ref: \S+-falha$/);
  });
}

test("/ad mostra o WhatsApp sem redirecionar no limite de tentativas", async ({
  page,
}) => {
  await page.route("**/api/**", (route) =>
    route.fulfill({ status: 429, json: { ok: false, code: "RATE_LIMITED" } }),
  );
  await page.goto("/ad");
  const form = page.locator("form#lead-form");
  await form.locator('input[name="nome"]').fill("Pessoa Teste");
  await form.locator('input[name="whatsapp"]').fill("48999990000");
  await form.getByRole("button", { name: "Quero testar grátis" }).click();

  await expect(
    form.getByRole("link", { name: "Chamar no WhatsApp" }),
  ).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  await page.waitForTimeout(3_500);
  expect(new URL(page.url()).pathname).toBe("/ad");
});
