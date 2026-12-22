import type { MetadataRoute } from "next";

import { blogPosts } from "@/content/blog";
import {
  helpArticles,
  helpCategories,
  helpErrors,
} from "@/content/help";
import { resources } from "@/content/resources";
import { solutions } from "@/content/solutions";
import { absoluteUrl } from "@/lib/site";

/**
 * Data da última mudança de conteúdo de cada página, não do último deploy.
 * O Google ignora `lastmod` que não bate com a página: ao mudar o texto de uma
 * delas, atualize a data aqui. Ajuste só visual não conta.
 */
const UPDATED = {
  home: "2026-12-21",
  erp: "2026-07-28",
  resourcesHub: "2026-07-28",
  resources: "2026-12-17",
  solutionsHub: "2026-07-28",
  solutions: "2026-12-21",
  help: "2026-12-17",
  helpErrors: "2026-07-28",
  company: "2026-12-17",
  contact: "2026-07-28",
  author: "2026-07-28",
  security: "2026-12-17",
  terms: "2026-12-17",
} as const;

function day(date: string) {
  return new Date(`${date}T12:00:00-03:00`);
}

/** Data mais recente de uma lista de conteúdos (AAAA-MM-DD ordena como texto). */
function latest(dates: string[]) {
  return day(dates.reduce((newest, date) => (date > newest ? date : newest)));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: day(UPDATED.home),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/erp"),
      lastModified: day(UPDATED.erp),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/recursos"),
      lastModified: day(UPDATED.resourcesHub),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...resources.map((resource) => ({
      url: absoluteUrl(`/recursos/${resource.slug}`),
      lastModified: day(UPDATED.resources),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: absoluteUrl("/solucoes"),
      lastModified: day(UPDATED.solutionsHub),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/solucoes/automotivo"),
      lastModified: day(UPDATED.solutions),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...solutions.map((solution) => ({
      url: absoluteUrl(`/solucoes/${solution.slug}`),
      lastModified: day(UPDATED.solutions),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: absoluteUrl("/blog"),
      lastModified: latest(
        blogPosts.map((post) => post.updatedAt ?? post.publishedAt),
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: day(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/ajuda"),
      lastModified: day(UPDATED.help),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/ajuda/erros"),
      lastModified: day(UPDATED.helpErrors),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...helpCategories
      .filter((category) =>
        helpArticles.some((article) => article.category === category.slug),
      )
      .map((category) => ({
        url: absoluteUrl(`/ajuda/categoria/${category.slug}`),
        lastModified: latest(
          helpArticles
            .filter((article) => article.category === category.slug)
            .map((article) => article.updatedAt),
        ),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...helpArticles.map((article) => ({
      url: absoluteUrl(`/ajuda/${article.slug}`),
      lastModified: day(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...helpErrors.map((article) => ({
      url: absoluteUrl(`/ajuda/erros/${article.slug}`),
      lastModified: day(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: absoluteUrl("/empresa"),
      lastModified: day(UPDATED.company),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/contato"),
      lastModified: day(UPDATED.contact),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/autores/ney-moraes"),
      lastModified: day(UPDATED.author),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/seguranca"),
      lastModified: day(UPDATED.security),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/termos"),
      lastModified: day(UPDATED.terms),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
