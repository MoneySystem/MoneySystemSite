import { defineConfig, devices } from "@playwright/test";

/**
 * Testes de ponta a ponta (PLANO-MELHORIA.md, 7.6).
 * Roda contra o build de produção (`next build && next start`) numa porta livre.
 * Pixels de terceiros são bloqueados em `e2e/fixtures.ts`.
 */
const PORT = Number(process.env.E2E_PORT ?? 3100);
const BASE_URL = process.env.E2E_BASE_URL ?? `http://127.0.0.1:${PORT}`;

const desktop = devices["Desktop Chrome"];
const mobile = devices["Pixel 7"];

export default defineConfig({
  testDir: "./e2e",
  outputDir: "./test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" },
  },
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
  },
  projects: [
    {
      name: "1440",
      use: { ...desktop, viewport: { width: 1440, height: 900 } },
    },
    {
      name: "1024",
      use: { ...desktop, viewport: { width: 1024, height: 768 } },
    },
    {
      name: "390",
      use: { ...mobile, viewport: { width: 390, height: 844 } },
    },
    {
      name: "360",
      use: { ...mobile, viewport: { width: 360, height: 780 } },
    },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        // No CI o `npm run check` já fez o build: E2E_SKIP_BUILD=1 evita repetir.
        command: process.env.E2E_SKIP_BUILD
          ? "npm run start"
          : "npm run build && npm run start",
        url: BASE_URL,
        env: { PORT: String(PORT) },
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
        stdout: "ignore",
        stderr: "pipe",
      },
});
