import Link from "next/link";

import { ArrowIcon } from "@/components/ArrowIcon";
import { Icon, type IconName } from "@/components/Icon";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const MAIN_LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Início", icon: "home" },
  { href: "/erp", label: "O que é ERP", icon: "dashboard" },
  { href: "/recursos", label: "Recursos do sistema", icon: "layers" },
  { href: "/solucoes", label: "Soluções por segmento", icon: "store" },
  { href: "/blog", label: "Blog", icon: "newspaper" },
  { href: "/contato", label: "Contato", icon: "whatsapp" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="not-found-page">
        <div className="container not-found-page__inner">
          <span className="not-found-page__icon" aria-hidden="true">
            <Icon name="compass" size={32} />
          </span>
          <p className="eyebrow">Erro 404</p>
          <h1>Esta página saiu do lugar.</h1>
          <p>
            O endereço pode ter mudado ou sido digitado com algum detalhe
            diferente. Acontece. Procure a resposta na Central de Ajuda ou siga
            por um dos caminhos abaixo.
          </p>
          <div className="button-row">
            <Link className="button button--primary" href="/ajuda#help-query">
              <Icon name="search" size={18} />
              <span>Buscar na Central de Ajuda</span>
            </Link>
            <Link className="button button--secondary" href="/">
              Voltar ao início <ArrowIcon />
            </Link>
          </div>
          <nav className="not-found-page__links" aria-label="Páginas principais">
            <ul>
              {MAIN_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
