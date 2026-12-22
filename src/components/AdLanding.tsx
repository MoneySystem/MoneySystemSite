import Link from "next/link";

import { AdLeadForm } from "@/components/AdLeadForm";
import { ArrowIcon } from "@/components/ArrowIcon";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import type { AdLandingContent } from "@/content/ad-segments";
import { startingPriceNote } from "@/content/plans";
import {
  MEASURED_RESPONSE_TIME,
  SUPPORT_HOURS,
  type SupportHours,
} from "@/lib/site";

import "@/app/ad/ad.css";

/**
 * Horário e tempo de resposta só aparecem quando o time os fornecer
 * (PLANO-MELHORIA.md, seções 2.1 e 10). Nunca inventar.
 */
function buildSupportNote(
  hours: SupportHours | null,
  responseTime: string | null,
) {
  const parts: string[] = [];
  if (hours) parts.push(`Horário de atendimento: ${hours.label}.`);
  if (responseTime) {
    parts.push(
      `Primeira resposta em até ${responseTime}${hours ? " no horário de atendimento" : ""}.`,
    );
  }
  return parts.length ? parts.join(" ") : null;
}

/** Recorte leve (AVIF/WebP) no lugar do PNG de 465 KB. Gerado por scripts/optimize-ad-image.mjs. */
function AdProductImage() {
  const sizes =
    "(max-width: 920px) min(92vw, 740px), (max-width: 1240px) 50vw, 615px";

  return (
    <picture>
      <source
        type="image/avif"
        srcSet="/images/ad-dashboard-640.avif 640w, /images/ad-dashboard.avif 962w"
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet="/images/ad-dashboard-640.webp 640w, /images/ad-dashboard.webp 962w"
        sizes={sizes}
      />
      <img
        src="/images/ad-dashboard.webp"
        alt="MoneySystem aberto em notebook e celular, com a visão geral da operação"
        width={962}
        height={698}
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}

export function AdLanding({ content }: { content: AdLandingContent }) {
  const supportNote = buildSupportNote(SUPPORT_HOURS, MEASURED_RESPONSE_TIME);
  const benefitsId = `${content.slug ?? "ad"}-benefits-title`;

  return (
    <div className="ad-page">
      <header className="ad-header">
        <div className="container ad-header__inner">
          <Logo href={null} priority />
          <p>
            Gestão para o setor automotivo <span aria-hidden="true">•</span>{" "}
            Quem atende é gente
          </p>
        </div>
      </header>

      <main id="conteudo">
        <section className="ad-hero">
          <div className="container ad-hero__grid">
            <div className="ad-hero__content">
              <p className="eyebrow">{content.eyebrow}</p>
              <h1>{content.h1}</h1>
              <p>{content.subtitle}</p>
              <ul aria-label="Diferenciais da conversa">
                {content.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="ad-price">{startingPriceNote}</p>
            </div>

            <div className="ad-form-column">
              <AdLeadForm origem={content.formRef} supportNote={supportNote} />
              <div className="ad-door">
                <p className="ad-door__label">Prefere conversar agora?</p>
                <WhatsAppCta
                  className="button button--dark button--full ad-door__button"
                  message={content.whatsappMessage}
                  cta={content.whatsappRef}
                >
                  <Icon name="whatsapp" size={18} />
                  Chamar no WhatsApp agora
                </WhatsAppCta>
                <p className="ad-door__note">
                  Quem atende é gente. A Mony é um recurso do seu sistema, não
                  o suporte.
                </p>
              </div>
            </div>

            <figure className="ad-product">
              <div className="ad-product__top">
                <span>
                  <i aria-hidden="true" />
                  Tela real do sistema
                </span>
                <span>Web + celular</span>
              </div>
              <AdProductImage />
              <figcaption>
                Acompanhe sua operação automotiva no computador e no celular.
              </figcaption>
            </figure>
          </div>
        </section>

        {content.segment && content.segment.steps.length ? (
          <section className="ad-flow" aria-labelledby="ad-flow-title">
            <div className="container ad-flow__grid">
              <div>
                <p className="eyebrow">{content.segment.name}</p>
                <h2 id="ad-flow-title">{content.segment.flowTitle}</h2>
                <p>{content.segment.pain}</p>
              </div>
              <ol>
                {content.segment.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <section className="ad-case" aria-labelledby="ad-case-title">
          <div className="container ad-case__grid">
            <p className="ad-case__number" aria-hidden="true">
              <strong>1990</strong>
              <span>é o ano em que a LunarFilm começou</span>
            </p>
            <div>
              <p className="eyebrow">Caso de cliente</p>
              <h2 id="ad-case-title">
                LunarFilm: no mercado desde 1990, migrou para o MoneySystem.
              </h2>
              <p>
                Uma empresa consolidada no mercado de películas trocou de
                sistema com o acompanhamento da equipe MoneySystem. A LunarFilm
                faz parte do mesmo grupo do MoneySystem.
              </p>
              <Link
                className="text-link"
                href="/blog/2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem"
              >
                Conhecer o case da LunarFilm
              </Link>
            </div>
          </div>
        </section>

        <section className="ad-results" aria-labelledby={benefitsId}>
          <div className="container">
            <div className="ad-results__heading">
              <p className="eyebrow">{content.benefitsEyebrow}</p>
              <h2 id={benefitsId}>{content.benefitsTitle}</h2>
            </div>
            <div
              className={`ad-results__grid ad-results__grid--${content.benefits.length}`}
            >
              {content.benefits.map((benefit, index) => (
                <article key={benefit.title}>
                  <span>
                    <Icon name={benefit.icon} size={22} />
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="ad-footer">
        <div className="container ad-footer__inner">
          <p>© {new Date().getFullYear()} MoneySystem.</p>
          <Link href="/termos">Termos e Privacidade</Link>
        </div>
      </footer>

      <a className="button button--primary ad-sticky-cta" href="#lead-form">
        <span>Receber a demonstração</span>
        <ArrowIcon direction="down" />
      </a>
    </div>
  );
}
