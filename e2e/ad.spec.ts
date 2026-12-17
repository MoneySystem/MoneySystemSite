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
