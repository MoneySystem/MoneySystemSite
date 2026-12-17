// Gera public/icons.svg (sprite) a partir dos SVGs do Lucide (licença ISC).
// Uso: node scripts/build-icons.mjs <pasta icons do lucide-static>
//   npm pack lucide-static && tar xzf lucide-static-*.tgz && node scripts/build-icons.mjs package/icons
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Nome no sprite -> nome do arquivo no Lucide.
const ICONS = JSON.parse(readFileSync(new URL("../src/lib/icons.json", import.meta.url), "utf8"));

const dir = process.argv[2];
if (!dir) {
  console.error("Informe a pasta icons do lucide-static.");
  process.exit(1);
}

const symbols = Object.entries(ICONS).map(([id, file]) => {
  const svg = readFileSync(join(dir, `${file}.svg`), "utf8");
  const body = svg
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/\s*\n\s*/g, "")
    .trim();
  return `<symbol id="${id}" viewBox="0 0 24 24">${body}</symbol>`;
});

const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><!-- Lucide (ISC) https://lucide.dev --><defs>${symbols.join("")}</defs></svg>\n`;
writeFileSync(new URL("../public/icons.svg", import.meta.url), sprite);
console.log(`public/icons.svg: ${symbols.length} ícones, ${sprite.length} bytes`);
