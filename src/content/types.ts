/**
 * Em `paragraphs`, `bullets` e `note`, `[texto](/rota)` vira link interno
 * (src/lib/inline-links.ts). Não use em `heading` nem em `numbered`: esses
 * campos também alimentam o índice do artigo e o JSON-LD.
 */
export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  note?: string;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  shortAnswer?: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  categories: string[];
  readingTime: string;
  entities?: string[];
  relatedSlugs?: string[];
  faqs?: BlogFaq[];
  sections: ContentSection[];
};

export type HelpArticle = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  updatedAt: string;
  keywords: string[];
  sections: ContentSection[];
};

export type HelpCategory = {
  slug: string;
  title: string;
  description: string;
};
