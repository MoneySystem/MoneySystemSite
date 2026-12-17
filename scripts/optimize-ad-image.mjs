/**
 * Gera as versões leves da imagem do produto usada como LCP na /ad.
 *
 * Origem: public/images/dashboard-devices.png (962 × 698, ~465 KB). O PNG
 * continua no repositório porque o JSON-LD da home aponta para ele.
 *
 * No desktop a figura ocupa ~615 px de largura; ×2 daria ~1230 px, acima do
 * original. Por isso a maior versão fica no tamanho nativo (962 px) e há uma
 * versão de 640 px para celular (~320 px exibidos × 2).
 *
 * Uso: node scripts/optimize-ad-image.mjs
 */
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = `${root}public/images/dashboard-devices.png`;
const widths = [
  { width: 962, suffix: "" },
  { width: 640, suffix: "-640" },
];

for (const { width, suffix } of widths) {
  const base = `${root}public/images/ad-dashboard${suffix}`;
  const pipeline = sharp(source).resize({ width, withoutEnlargement: true });

  await pipeline
    .clone()
    .avif({ quality: 55, effort: 7 })
    .toFile(`${base}.avif`);
  await pipeline
    .clone()
    .webp({ quality: 78, effort: 6, alphaQuality: 90 })
    .toFile(`${base}.webp`);

  for (const extension of ["avif", "webp"]) {
    const { size } = await stat(`${base}.${extension}`);
    console.log(`${base}.${extension}: ${(size / 1024).toFixed(1)} KB`);
  }
}
