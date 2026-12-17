"use client";

import Link from "next/link";

import { Icon } from "@/components/Icon";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="conteudo" className="not-found-page">
      <div className="container not-found-page__inner">
        <span className="not-found-page__icon" aria-hidden="true">
          <Icon name="alert" size={32} />
        </span>
        <p className="eyebrow">Algo saiu do esperado</p>
        <h1>Não foi possível carregar esta página.</h1>
        <p>
          Pode ter sido uma falha passageira. Tente de novo; se continuar,
          procure na Central de Ajuda ou fale com a nossa equipe.
        </p>
        <div className="button-row">
          <button className="button button--primary" type="button" onClick={reset}>
            <Icon name="rotate-ccw" size={18} />
            <span>Tentar novamente</span>
          </button>
          <Link className="button button--secondary" href="/ajuda#help-query">
            <Icon name="search" size={18} />
            <span>Buscar na Central de Ajuda</span>
          </Link>
        </div>
        <nav className="not-found-page__links" aria-label="Páginas principais">
          <ul>
            <li>
              <Link href="/">
                <Icon name="home" size={18} />
                Início
              </Link>
            </li>
            <li>
              <Link href="/ajuda/erros">
                <Icon name="alert" size={18} />
                Erros frequentes
              </Link>
            </li>
            <li>
              <Link href="/contato">
                <Icon name="whatsapp" size={18} />
                Contato
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
}
