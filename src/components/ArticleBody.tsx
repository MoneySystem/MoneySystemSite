import { Fragment, type ReactNode } from "react";

import type { ContentSection } from "@/content/types";

type ArticleBodyProps = {
  sections: ContentSection[];
  sectionIds?: string[];
  /** Conteúdo extra (ex.: CTA contextual) inserido depois da seção `afterIndex`. */
  insert?: { afterIndex: number; node: ReactNode };
};

export function ArticleBody({ sections, sectionIds, insert }: ArticleBodyProps) {
  return (
    <div className="article-body">
      {sections.map((section, index) => (
        <Fragment key={section.heading}>
          <section id={sectionIds?.[index]}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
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
                <p>{section.note}</p>
              </aside>
            ) : null}
          </section>
          {insert && insert.afterIndex === index ? insert.node : null}
        </Fragment>
      ))}
    </div>
  );
}
