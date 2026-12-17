import { PAGES, expect, test } from "./fixtures";

for (const path of PAGES) {
  test.describe(`layout ${path}`, () => {
    test("sem rolagem horizontal", async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("load");

      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        const width = doc.clientWidth;
        // Elementos visíveis que passam da borda direita (ajuda a achar o culpado).
        const offenders = Array.from(document.querySelectorAll("body *"))
          .filter((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return false;
            return rect.right > width + 1 || rect.left < -1;
          })
          .filter((el) => {
            // Só os mais externos; descarta conteúdo cortado por ancestral com overflow.
            let parent = el.parentElement;
            while (parent && parent !== document.body) {
              const style = getComputedStyle(parent);
              if (style.overflowX !== "visible" || style.position === "fixed") {
                return false;
              }
              parent = parent.parentElement;
            }
            return true;
          })
          .slice(0, 5)
          .map((el) => {
            const cls =
              typeof el.className === "string" && el.className
                ? `.${el.className.trim().split(/\s+/).join(".")}`
                : "";
            const r = el.getBoundingClientRect();
            return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${cls} [${Math.round(r.left)}..${Math.round(r.right)}]`;
          });

        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: width,
          offenders,
        };
      });

      expect(
        overflow.scrollWidth,
        `scrollWidth ${overflow.scrollWidth} > ${overflow.clientWidth}; candidatos: ${overflow.offenders.join(", ") || "nenhum"}`,
      ).toBeLessThanOrEqual(overflow.clientWidth);
    });

    test("um único h1", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).not.toBeEmpty();
    });

    test("link de pular leva o foco para #conteudo", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("#conteudo")).toHaveCount(1);

      await page.keyboard.press("Tab");
      const skip = page.locator("a.skip-link");
      await expect(skip).toBeFocused();
      await expect(skip).toHaveAttribute("href", "#conteudo");
      await expect(skip).toBeInViewport();

      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#conteudo$/);

      // Se #conteudo não for focável, o navegador move o ponto de partida da
      // navegação sequencial: o próximo Tab precisa cair dentro dele.
      const focusedInside = async () =>
        page.evaluate(() => {
          const main = document.getElementById("conteudo");
          const active = document.activeElement;
          return !!main && !!active && (active === main || main.contains(active));
        });

      if (!(await focusedInside())) {
        await page.keyboard.press("Tab");
      }
      expect(await focusedInside()).toBe(true);
    });
  });
}
