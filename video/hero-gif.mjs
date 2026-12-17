// Gera o GIF da "soma" do hero para o comercial usar no WhatsApp, e-mail e Google Business Profile.
// Uso: com o site rodando (npm run build && npm run start), rode
//   node video/hero-gif.mjs [url] [saída]
// Padrão: http://localhost:3000/ -> video/out/hero-soma.gif
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import { chromium } from "@playwright/test";
import gifenc from "gifenc";
import sharp from "sharp";

const { GIFEncoder, quantize, applyPalette } = gifenc;
const url = process.argv[2] ?? "http://localhost:3000/";
const output = process.argv[3] ?? new URL("./out/hero-soma.gif", import.meta.url).pathname;

const FPS = 10;
const DURATION_MS = 3000;
const HOLD_FRAMES = FPS * 2; // segura o estado final 2 s antes de repetir
const WIDTH = 480;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 });
await page.route(/facebook|openai/, (route) => route.abort());
await page.goto(url, { waitUntil: "domcontentloaded" });
const ledger = page.locator(".hero-ledger__frame");
await ledger.waitFor();
// Margem em volta do painel para os fragmentos aparecerem voando.
const box = await ledger.boundingBox();
const clip = { x: Math.max(0, box.x - 80), y: Math.max(0, box.y - 140), width: box.width + 300, height: box.height + 260 };

// Reinicia as animações para capturar do começo.
await page.evaluate(() => document.getAnimations().forEach((animation) => { animation.cancel(); animation.play(); }));

const frames = [];
const start = Date.now();
while (Date.now() - start < DURATION_MS) {
  frames.push(await page.screenshot({ clip, type: "png" }));
  await page.waitForTimeout(Math.max(0, 1000 / FPS - 40));
}
await browser.close();

const gif = GIFEncoder();
let size;
for (const [index, png] of frames.entries()) {
  const { data, info } = await sharp(png).resize({ width: WIDTH }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  size = info;
  const palette = quantize(data, 48);
  const indexed = applyPalette(data, palette);
  const isLast = index === frames.length - 1;
  gif.writeFrame(indexed, info.width, info.height, { palette, delay: isLast ? (1000 / FPS) * HOLD_FRAMES : 1000 / FPS });
}
gif.finish();
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, gif.bytes());
console.log(`${output}: ${frames.length} quadros, ${size.width}×${size.height}, ${(gif.bytes().length / 1024).toFixed(0)} KB`);
