import { blockThirdParty, expect, test } from "./fixtures";

const WHATSAPP = 'a[href^="https://wa.me/"]';

test.describe("teclado", () => {
  test("Tab a partir do topo chega ao primeiro CTA do WhatsApp com foco visível", async ({
    page,
  }) => {
    await page.goto("/");
    // No celular o CTA do cabeçalho fica oculto; vale o primeiro visível.
    const first = page.locator(WHATSAPP).filter({ visible: true }).first();
    await expect(first).toBeVisible();

    let reached = false;
    for (let i = 0; i < 60; i += 1) {
      await page.keyboard.press("Tab");
      const isFirst = await first.evaluate((el) => el === document.activeElement);
      if (isFirst) {
        reached = true;
        break;
      }
    }
    expect(reached, "o primeiro link wa.me não foi alcançado em 60 Tabs").toBe(true);

    await expect(first).toBeFocused();
    await expect(first).toBeInViewport();

    const ring = await first.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        focusVisible: el.matches(":focus-visible"),
        outlineStyle: style.outlineStyle,
        outlineWidth: parseFloat(style.outlineWidth) || 0,
        boxShadow: style.boxShadow,
      };
    });
    expect(ring.focusVisible).toBe(true);
    const hasOutline = ring.outlineStyle !== "none" && ring.outlineWidth >= 1;
    const hasShadowRing = ring.boxShadow !== "none" && ring.boxShadow !== "";
    expect(
      hasOutline || hasShadowRing,
      `sem indicador de foco: outline ${ring.outlineStyle} ${ring.outlineWidth}px, box-shadow ${ring.boxShadow}`,
    ).toBe(true);
  });
});

test.describe("atribuição dos CTAs do WhatsApp", () => {
  for (const path of ["/", "/ad"]) {
    test(`todo link wa.me em ${path} tem data-cta e Ref no texto`, async ({ page }) => {
      await page.goto(path);
      const links = await page.locator(WHATSAPP).evaluateAll((els) =>
        els.map((el) => ({
          href: el.getAttribute("href") ?? "",
          cta: el.getAttribute("data-cta"),
          label: (el.textContent ?? "").trim().slice(0, 60),
        })),
      );
      // Em /ad o link do WhatsApp só aparece depois do envio do formulário.
      if (path === "/") {
        expect(links.length, `nenhum link wa.me em ${path}`).toBeGreaterThan(0);
      }

      const problems: string[] = [];
      for (const link of links) {
        const cta = link.cta?.trim();
        if (!cta) {
          problems.push(`sem data-cta: "${link.label}"`);
          continue;
        }
        const text = new URL(link.href).searchParams.get("text") ?? "";
        if (!text.includes(`Ref: ${cta}`)) {
          problems.push(`texto sem "Ref: ${cta}": "${link.label}"`);
        }
      }
      expect(problems, problems.join("\n")).toEqual([]);
    });
  }
});

test.describe("movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });

  test("/ renderiza sem animação infinita rodando", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    // Dá tempo para animações atrasadas e observers começarem.
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(800);

    const running = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((animation) => {
          const timing = animation.effect?.getComputedTiming();
          return (
            animation.playState === "running" &&
            timing?.iterations === Infinity
          );
        })
        .map((animation) => {
          const target = (animation.effect as KeyframeEffect | null)?.target;
          const name =
            "animationName" in animation
              ? (animation as CSSAnimation).animationName
              : animation.id || "web-animation";
          const el = target
            ? `${target.tagName.toLowerCase()}${target.id ? `#${target.id}` : ""}${
                typeof target.className === "string" && target.className
                  ? `.${target.className.trim().split(/\s+/).join(".")}`
                  : ""
              }`
            : "?";
          return `${name} em ${el}`;
        }),
    );
    expect(running, running.join("\n")).toEqual([]);
  });
});

test.describe("JavaScript desligado", () => {
  test("/ mostra h1, planos e links do WhatsApp", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    await blockThirdParty(context);
    const page = await context.newPage();
    try {
      await page.goto("/");
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("#planos")).toBeVisible();
      // O CTA do cabeçalho fica oculto no celular; basta haver links visíveis.
      const visible = page.locator(WHATSAPP).filter({ visible: true });
      expect(await visible.count()).toBeGreaterThan(0);
      await expect(visible.first()).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
