#!/usr/bin/env node
/**
 * Soma o gzip do JS que cada rota carrega (PLANO-MELHORIA.md, 7.6).
 * O Next 16 não imprime mais o "First Load JS", então lemos o HTML
 * pré-renderizado em `.next/server/app/*.html`, coletamos todo
 * `/_next/static/**.js` referenciado (scripts, preloads e o payload RSC),
 * exceto os `<script noModule>` (polyfills que navegador moderno não baixa),
 * e comprimimos cada arquivo de `.next/static` com gzip no nível padrão
 * (o mesmo do `next start`). KB decimais (1 KB = 1000 bytes), como a base
 * de 165,9 KB do REDESIGN-REPORT.md.
 *
 * Uso: `npm run build && npm run size`
 * Orçamento: / ≤ 181 KB gz (base 165,9 KB + 15 KB). Sai com código 1 se passar.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const NEXT_DIR = path.join(ROOT, ".next");
const APP_DIR = path.join(NEXT_DIR, "server", "app");

/** rota → arquivo HTML pré-renderizado e orçamento (KB gz, null = só informa). */
const ROUTES = [
  { route: "/", html: "index.html", budgetKb: 181 },
  { route: "/ad", html: "ad.html", budgetKb: null },
];

const kb = (bytes) => bytes / 1000;
const fmt = (bytes) => `${kb(bytes).toFixed(1)} KB`;

if (!existsSync(APP_DIR)) {
  console.error("js-size: .next/server/app não existe. Rode `npm run build` antes.");
  process.exit(2);
}

const gzipCache = new Map();
function gzipSize(file) {
  if (!gzipCache.has(file)) {
    gzipCache.set(file, gzipSync(readFileSync(file)).length);
  }
  return gzipCache.get(file);
}

function chunksFor(htmlFile) {
  const html = readFileSync(htmlFile, "utf8");
  const noModule = new Set();
  for (const tag of html.matchAll(/<script\b[^>]*>/gi)) {
    if (!/\bnomodule\b/i.test(tag[0])) continue;
    const src = tag[0].match(/src="\/_next\/(static\/[^"]+?\.js)"/);
    if (src) noModule.add(decodeURIComponent(src[1]));
  }

  const found = new Set();
  for (const match of html.matchAll(/\/_next\/(static\/[A-Za-z0-9_\-./~%@]+?\.js)/g)) {
    found.add(decodeURIComponent(match[1]));
  }
  return [...found].filter((rel) => !noModule.has(rel));
}

let failed = false;
const rows = [];

for (const { route, html, budgetKb } of ROUTES) {
  const htmlFile = path.join(APP_DIR, html);
  if (!existsSync(htmlFile)) {
    console.error(`js-size: ${route}: ${path.relative(ROOT, htmlFile)} não encontrado (rota dinâmica?).`);
    failed = true;
    continue;
  }

  let raw = 0;
  let gz = 0;
  const missing = [];
  const chunks = chunksFor(htmlFile);
  for (const rel of chunks) {
    const file = path.join(NEXT_DIR, rel);
    if (!existsSync(file)) {
      missing.push(rel);
      continue;
    }
    raw += readFileSync(file).length;
    gz += gzipSize(file);
  }

  const over = budgetKb !== null && kb(gz) > budgetKb;
  if (over) failed = true;
  if (missing.length) {
    console.warn(`js-size: ${route}: ${missing.length} chunk(s) referenciados não existem em .next/:`);
    for (const rel of missing) console.warn(`  - ${rel}`);
    failed = true;
  }

  rows.push({
    rota: route,
    arquivos: chunks.length - missing.length,
    bruto: fmt(raw),
    gzip: fmt(gz),
    orcamento: budgetKb === null ? "-" : `${budgetKb} KB`,
    status: budgetKb === null ? "info" : over ? "ACIMA" : "ok",
  });
}

console.table(rows);

if (failed) {
  console.error("js-size: falhou (orçamento estourado ou build incompleto).");
  process.exit(1);
}
