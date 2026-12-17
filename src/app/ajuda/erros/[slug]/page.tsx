import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/ArticleBody";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentCta } from "@/components/ContentCta";
import { HelpFeedback } from "@/components/HelpFeedback";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getHelpError, helpErrors } from "@/content/help";
import { articleSchema } from "@/lib/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return helpErrors.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getHelpError(slug);
  if (!article) return {};

  return {
    title: `${article.title} | Ajuda`,
    description: article.summary,
    alternates: { canonical: `/ajuda/erros/${article.slug}` },
  };
}

export default async function HelpErrorArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getHelpError(slug);
  if (!article) notFound();
  const path = `/ajuda/erros/${article.slug}`;
  const structuredData = articleSchema({
    path,
    type: "TechArticle",
    headline: article.title,
    description: article.summary,
    dateModified: article.updatedAt,
    author: { type: "Organization" },
    keywords: article.keywords,
    breadcrumbs: [
      { name: "Início", path: "/" },
      { name: "Central de Ajuda", path: "/ajuda" },
      { name: "Erros frequentes", path: "/ajuda/erros" },
      { name: article.title },
    ],
  });

  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <article>
          <header className="help-article-hero help-article-hero--error">
            <div className="container help-article-hero__inner">
              <Breadcrumbs
                items={[
                  { label: "Início", href: "/" },
                  { label: "Ajuda", href: "/ajuda" },
                  { label: "Erros frequentes", href: "/ajuda/erros" },
                  { label: article.title },
                ]}
              />
              <p className="eyebrow eyebrow--bright eyebrow--icon">
                <Icon name="alert" size={16} />
                Erro frequente
              </p>
              <h1>{article.title}</h1>
              <p>{article.summary}</p>
            </div>
          </header>

          <div className="container help-error-layout">
            <aside>
              <strong>Antes de alterar</strong>
              <p>
                Anote o código, a mensagem completa, a data e o documento
                afetado.
              </p>
            </aside>
            <div className="article-main">
              <ArticleBody sections={article.sections} />
              <HelpFeedback path={path} />
            </div>
          </div>
        </article>

        <ContentCta
          topic={article.slug.includes("estoque") ? "estoque" : "fiscal"}
          source="erro"
          placement="fim"
          articleTitle={article.title}
        />
      </main>
      <SiteFooter />
      <JsonLd data={structuredData} />
    </>
  );
}
