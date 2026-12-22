import { describe, expect, it } from "vitest";

import { blogPosts } from "@/content/blog";
import { resources } from "@/content/resources";
import { startingPriceNote, trialNote } from "@/content/plans";
import { solutions } from "@/content/solutions";
import { helpArticles, helpErrors } from "@/content/help";
import { parseInlineLinks } from "@/lib/inline-links";

const PRODUCT_ROUTES = new Set([
  "/erp",
  "/recursos",
  "/solucoes",
  "/solucoes/automotivo",
  ...resources.map(({ slug }) => `/recursos/${slug}`),
  ...solutions.map(({ slug }) => `/solucoes/${slug}`),
]);

const hrefs = (text: string) =>
  parseInlineLinks(text).flatMap(({ href }) => (href ? [href] : []));

describe.each(blogPosts)("links do post $slug", (post) => {
  const blocks = post.sections.flatMap((section) => [
    ...(section.paragraphs ?? []),
    ...(section.bullets ?? []),
    ...(section.numbered ?? []),
    ...(section.note ? [section.note] : []),
  ]);
  const links = blocks.flatMap(hrefs);

  it("leva a pelo menos duas páginas de produto, sem repetir destino", () => {
    expect(links.length).toBeGreaterThanOrEqual(2);
    expect(new Set(links).size).toBe(links.length);
  });

  it("só aponta para rotas que existem", () => {
    expect(links.filter((href) => !PRODUCT_ROUTES.has(href))).toEqual([]);
  });

  it("traz o primeiro link na primeira metade do texto", () => {
    const first = blocks.findIndex((block) => hrefs(block).length > 0);
    const before = blocks.slice(0, first).join(" ").length;
    expect(before / blocks.join(" ").length).toBeLessThan(0.5);
  });

  it("não usa link em campos que alimentam o índice ou o JSON-LD", () => {
    const plain = [
      post.title,
      post.excerpt,
      post.shortAnswer ?? "",
      ...(post.faqs ?? []).flatMap(({ question, answer }) => [question, answer]),
      ...post.sections.flatMap(({ heading, numbered }) => [heading, ...(numbered ?? [])]),
    ];
    expect(plain.flatMap(hrefs)).toEqual([]);
  });
});

it("os links das páginas de segmento existem", () => {
  const routes = new Set([
    ...PRODUCT_ROUTES,
    ...blogPosts.map(({ slug }) => `/blog/${slug}`),
    ...helpArticles.map(({ slug }) => `/ajuda/${slug}`),
    ...helpErrors.map(({ slug }) => `/ajuda/erros/${slug}`),
  ]);
  const links = solutions.flatMap(({ sections, related }) => [
    ...sections.flatMap(({ paragraphs, bullets, note }) =>
      [...(paragraphs ?? []), ...(bullets ?? []), note ?? ""].flatMap(hrefs),
    ),
    ...related.map(({ href }) => href),
  ]);
  expect(links.filter((href) => !routes.has(href))).toEqual([]);
});

it("toda tabela tem o mesmo número de colunas em todas as linhas", () => {
  const tables = [...blogPosts, ...solutions, ...helpArticles, ...helpErrors]
    .flatMap(({ sections }) => sections)
    .flatMap(({ table }) => (table ? [table] : []));
  expect(tables.length).toBeGreaterThan(0);
  for (const { head, rows } of tables) {
    expect(rows.filter((row) => row.length !== head.length)).toEqual([]);
  }
});

it("os slugs relacionados existem e o título do Google cabe com a marca", () => {
  const slugs = new Set(blogPosts.map(({ slug }) => slug));
  for (const post of blogPosts) {
    expect((post.relatedSlugs ?? []).filter((slug) => !slugs.has(slug))).toEqual([]);
    if (post.seoTitle) expect(`${post.seoTitle} | MoneySystem`.length).toBeLessThanOrEqual(60);
  }
});

it("a oferta de teste e os preços vêm de plans.ts", () => {
  expect(startingPriceNote).toContain(trialNote);
  expect(startingPriceNote).toMatch(/R\$\s190 .*R\$\s290/);
});

it("os posts do mercado de películas levam à página de películas", () => {
  for (const slug of [
    "2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem",
    "2025-03-12-sistema-para-mercado-de-peliculas",
  ]) {
    const post = blogPosts.find((item) => item.slug === slug);
    expect(JSON.stringify(post?.sections)).toContain("](/solucoes/peliculas-e-ppf)");
  }
});
