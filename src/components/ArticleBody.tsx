import { Fragment, type ReactNode } from "react";
import Link from "next/link";

import type { ContentSection } from "@/content/types";
import { parseInlineLinks } from "@/lib/inline-links";

type ArticleBodyProps = {
  sections: ContentSection[];
  sectionIds?: string[];
  /** Conteúdo extra (ex.: CTA contextual) inserido depois da seção `afterIndex`. */
  insert?: { afterIndex: number; node: ReactNode };
};

function InlineText({ text }: { text: string }) {
  return parseInlineLinks(text).map((part, index) =>
    part.href ? (
      <Link className="inline-link" href={part.href} key={index}>
        {part.text}
      </Link>
    ) : (
      <Fragment key={index}>{part.text}</Fragment>
    ),
  );
}

export function ArticleBody({ sections, sectionIds, insert }: ArticleBodyProps) {
  return (
    <div className="article-body">
      {sections.map((section, index) => (
        <Fragment key={section.heading}>
          <section id={sectionIds?.[index]}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>
                <InlineText text={paragraph} />
              </p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            ) : null}
            {section.numbered ? (
              <ol>
                {section.numbered.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : null}
            {section.note ? (
              <aside className="article-note">
                <span>Importante</span>
                <p>
                  <InlineText text={section.note} />
                </p>
              </aside>
            ) : null}
          </section>
          {insert && insert.afterIndex === index ? insert.node : null}
        </Fragment>
      ))}
    </div>
  );
}
