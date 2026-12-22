import { test as base, expect, type BrowserContext } from "@playwright/test";

/** Pixels e SDKs de terceiros: nunca devem disparar a partir dos testes. */
export function isThirdPartyTracker(url: URL): boolean {
  const host = url.hostname;
  return (
    host === "connect.facebook.net" ||
    host === "facebook.com" ||
    host.endsWith(".facebook.com") ||
    /^bzr[^.]*\.openai\.com$/.test(host)
  );
}

export async function blockThirdParty(context: BrowserContext) {
  await context.route(
    (url) => isThirdPartyTracker(url),
    (route) => route.abort("blockedbyclient"),
  );
}

export const test = base.extend<{ blockTrackers: void }>({
  blockTrackers: [
    async ({ context }, use) => {
      await blockThirdParty(context);
      await use();
    },
    { auto: true },
  ],
});

export { expect };

/** Rotas cobertas pelos testes de layout. */
export const PAGES = [
  "/",
  "/ad",
  "/ad/peliculas-e-ppf",
  "/solucoes/oficinas",
  "/blog",
  "/ajuda",
  "/solucoes/peliculas-e-ppf",
  "/blog/quanto-custa-sistema-para-loja-de-insulfilm",
  "/recursos/controle-financeiro",
] as const;
