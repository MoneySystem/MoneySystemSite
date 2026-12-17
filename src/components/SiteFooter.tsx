import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { resources } from "@/content/resources";
import { solutions } from "@/content/solutions";
import {
  HOME_WHATSAPP_MESSAGE,
  LOGIN_URL,
  MEASURED_RESPONSE_TIME,
  SUPPORT_HOURS,
} from "@/lib/site";

const columns = [
  {
    title: "Produto",
    links: [
      ["/erp", "ERP"],
      ["/recursos", "Recursos do sistema"],
      ...resources.map(({ slug, eyebrow }) => [`/recursos/${slug}`, eyebrow]),
      ["/#planos", "Planos"],
    ],
  },
  {
    title: "Segmentos",
    links: [
      ["/solucoes/automotivo", "Automotivo"],
      ...solutions.map(({ slug, eyebrow }) => [
        `/solucoes/${slug}`,
        eyebrow.replace(/^MoneySystem (?:para|no|nas|em) /i, "").replace(/^./u, (letter) => letter.toUpperCase()),
      ]),
      ["/solucoes", "Todas as soluções"],
    ],
  },
  {
    title: "Recursos",
    links: [
      ["/blog", "Blog"],
      ["/blog/o-que-e-erp", "O que é ERP?"],
      ["/blog/como-funciona-um-erp", "Como funciona um ERP?"],
      ["/blog/como-escolher-um-erp", "Como escolher um ERP?"],
      ["/blog/como-organizar-uma-empresa", "Como organizar uma empresa?"],
      ["/blog/como-controlar-estoque", "Como controlar estoque"],
      ["/blog/como-organizar-ordens-de-servico", "Como organizar ordens de serviço"],
      ["/ajuda", "Central de Ajuda"],
      ["/ajuda/configuracao-inicial-erp", "Configuração inicial"],
      ["/ajuda/migracao-dados-implantacao", "Migração e implantação"],
      ["/ajuda/emitir-nfe", "Como emitir NF-e"],
      ["/ajuda/erros", "Erros e soluções"],
    ],
  },
  {
    title: "Empresa",
    links: [
      ["/empresa", "Sobre o MoneySystem"],
      ["/contato", "Contato"],
      ["/autores/ney-moraes", "Ney Moraes"],
      ["/termos", "Termos de Uso e Privacidade"],
      ["/seguranca", "Segurança e dados"],
      ["/blog/2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem", "Caso LunarFilm"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__intro">
        <Logo />
        <p>O sistema que coloca vendas, financeiro, estoque, notas e serviços em ordem.</p>
      </div>

      <nav className="container site-footer__main" aria-label="Rodapé">
        {columns.map(({ title, links }) => (
          <div className="site-footer__column" key={title}>
            <p className="footer-label">{title}</p>
            {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
          </div>
        ))}
        <div className="site-footer__column">
          <p className="footer-label">Fale com a gente</p>
          <WhatsAppCta
            message={HOME_WHATSAPP_MESSAGE}
            cta="footer"
            className="site-footer__whatsapp"
          >
            Conversar no WhatsApp
          </WhatsAppCta>
          <a href={LOGIN_URL}>Acessar sistema</a>
          <h2>Suporte feito por pessoas da equipe.</h2>
          <p>Fale pelo WhatsApp oficial para conhecer o sistema ou tirar dúvidas de uso.</p>
          {/* Horário e prazo só aparecem quando o time informar (src/lib/site.ts, PLANO-MELHORIA.md seção 10). */}
          {SUPPORT_HOURS ? (
            <p className="site-footer__support-meta">
              <Icon name="clock" size={14} /> {SUPPORT_HOURS.label}
            </p>
          ) : null}
          {MEASURED_RESPONSE_TIME ? (
            <p className="site-footer__support-meta">
              Primeira resposta medida: {MEASURED_RESPONSE_TIME}
            </p>
          ) : null}
        </div>
      </nav>

      <div className="container site-footer__bottom">
        {/* TODO(time): CNPJ, endereço, redes e meios de pagamento entram aqui quando forem informados. Não inventar. */}
        <p>© {new Date().getFullYear()} MoneySystem. Todos os direitos reservados.</p>
        <div className="site-footer__legal">
          <a href="/empresa">Empresa</a>
          <a href="/contato">Contato</a>
          <a href="/termos">Termos de Uso e Privacidade</a>
          <a href="/seguranca">Segurança e dados</a>
          {/* "#top" é o topo do documento pela especificação HTML; não precisa de JS. */}
          <a className="site-footer__top" href="#top">
            <Icon name="to-top" size={14} /> Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
