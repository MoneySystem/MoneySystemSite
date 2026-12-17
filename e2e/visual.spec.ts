import { expect, test } from "./fixtures";

/**
 * Regressão visual. Desligada por padrão enquanto o redesign está em curso:
 * rode com `VISUAL=1 npm run e2e -- visual` (e `--update-snapshots` para gerar a base).
 */
test.skip(!process.env.VISUAL, "regressão visual só com VISUAL=1");

test.use({ reducedMotion: "reduce" });

for (const path of ["/", "/ad", "/solucoes/oficinas"]) {
  test(`captura ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);
    const name = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}
