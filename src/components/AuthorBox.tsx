import Link from "next/link";

import { ArrowIcon } from "@/components/ArrowIcon";
import { Icon } from "@/components/Icon";

/** Caixa do autor no fim do post. Só usa textos que já existem nas páginas de autor e empresa. */
export function AuthorBox({ author }: { author: string }) {
  if (author === "Ney Moraes") {
    return (
      <aside className="author-box" aria-label="Sobre o autor">
        <span className="author-box__avatar" aria-hidden="true">
          NM
        </span>
        <div>
          <p className="author-box__label">Escrito por</p>
          <p className="author-box__name">Ney Moraes</p>
          <p>
            Autor no Blog MoneySystem, com conteúdos sobre gestão empresarial,
            organização financeira, ERP e operações do mercado de películas.
          </p>
          <Link className="text-link" href="/autores/ney-moraes">
            Ver artigos de Ney Moraes <ArrowIcon />
          </Link>
        </div>
      </aside>
    );
  }

  return (
    <aside className="author-box" aria-label="Sobre o autor">
      <span className="author-box__avatar" aria-hidden="true">
        <Icon name="users" size={24} />
      </span>
      <div>
        <p className="author-box__label">Escrito por</p>
        <p className="author-box__name">{author}</p>
        <p>
          Conteúdo do Blog MoneySystem sobre ERP, organização empresarial e
          rotinas de gestão.
        </p>
        <Link className="text-link" href="/empresa">
          Conhecer o MoneySystem <ArrowIcon />
        </Link>
      </div>
    </aside>
  );
}
