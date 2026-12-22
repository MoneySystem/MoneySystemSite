/* eslint-disable @next/next/no-html-link-for-pages -- Native links keep the static marketing page free of client-side navigation work. */
import type { CSSProperties } from "react";

import { ArrowIcon } from "@/components/ArrowIcon";
import { HeroChaos } from "@/components/home/HeroChaos";
import { Pricing } from "@/components/home/Pricing";
import { ProductBento } from "@/components/home/ProductBento";
import { SupportStatus } from "@/components/home/SupportStatus";
import { TimeQuestion } from "@/components/home/TimeQuestion";
import { Icon, type IconName } from "@/components/Icon";
import { SaleStory } from "@/components/SaleStory";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { faqs, guides, painPoints, readingMinutes } from "@/content/home";
import { automotiveSegment, solutions } from "@/content/solutions";
import { HOME_WHATSAPP_MESSAGE } from "@/lib/site";

import "../home.css";
import "../home-v2.css";

// Segmentos vêm de src/content/solutions.ts (ícone, matiz do acento e micro-história).
const segmentLabel = (eyebrow: string) =>
  eyebrow.replace(/^MoneySystem (?:para|no|nas|em) /i, "").replace(/^./u, (letter) => letter.toUpperCase());

const segments: { label: string; href: string; icon: IconName; hue: number; story: string }[] = [
  ...solutions.map((solution) => ({
    label: segmentLabel(solution.eyebrow),
    href: `/solucoes/${solution.slug}`,
    icon: solution.icon,
    hue: solution.accentHue,
    story: solution.story,
  })),
  {
    label: "Automotivo",
    href: "/solucoes/automotivo",
    icon: automotiveSegment.icon,
    hue: automotiveSegment.accentHue,
    story: automotiveSegment.story,
  },
];

export function HomeV2() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="home home-v2">
        {/* 1. Hero (pico 1): H1 e CTA prontos do servidor, sem animação; o painel encena a soma. */}
        <section className="v2-hero" data-theme="dark">
          <div className="container v2-hero__grid">
            <div className="v2-hero__copy">
              <p className="eyebrow">Sistema de gestão empresarial (ERP) online</p>
              <h1>Sua empresa não precisa morar na sua cabeça.</h1>
              <p className="v2-hero__lead">
                O que hoje está no caderno, no post-it e no WhatsApp entra num lugar só,
                e o MoneySystem mostra quanto entrou, o que vence e o que precisa da sua atenção.
              </p>
              <div className="button-row">
                <WhatsAppCta message={HOME_WHATSAPP_MESSAGE} className="button button--primary v2-hero__cta" cta="home-hero">
                  Quero minha empresa em ordem
                </WhatsAppCta>
                <a className="button button--ghost-light" href="#como-funciona">
                  Ver como funciona <ArrowIcon direction="down" />
                </a>
              </div>
              <ul className="v2-hero__trust" aria-label="Diferenciais">
                <li><Icon name="check" size={16} />Teste grátis em qualquer plano</li>
                <li><Icon name="check" size={16} />Migração gratuita dos dados</li>
                <li><Icon name="check" size={16} />Atendimento feito por pessoas</li>
              </ul>
            </div>
            <HeroChaos />
          </div>
        </section>

        {/* Faixa de prova. TODO(time): trocar por logos de clientes autorizados. */}
        <section className="v2-proof" aria-label="Segmentos atendidos">
          <div className="container v2-proof__inner">
            <p>Organiza a rotina de</p>
            <ul>
              {segments.slice(0, 7).map((segment) => (
                <li key={segment.href}><Icon name={segment.icon} size={18} />{segment.label}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2. Problema + pergunta das horas (split sticky). */}
        <section className="v2-problem section">
          <div className="container v2-problem__grid">
            <div className="v2-problem__list">
              <p className="eyebrow eyebrow--ink">O problema</p>
              <h2>Não é falta de esforço. É informação espalhada.</h2>
              <ol>
                {painPoints.map((item) => (
                  <li key={item.title} className="reveal">
                    <span>{item.label}</span>
                    <h3>{item.title}</h3>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="v2-problem__aside">
              <TimeQuestion />
            </aside>
          </div>
        </section>

        {/* 3. "Você registra uma vez" (pico 2). */}
        <SaleStory />

        {/* 4. Produto real em bento. */}
        <section className="v2-product section" id="recursos">
          <div className="container">
            <div className="v2-heading">
              <p className="eyebrow eyebrow--ink">Telas reais</p>
              <h2>Abra o sistema e veja o que precisa da sua atenção.</h2>
              <p>Toque nos números das telas para ver o que cada parte mostra.</p>
            </div>
            <ProductBento />
            <a className="text-link v2-product__more" href="/recursos">
              Ver todos os recursos explicados <ArrowIcon />
            </a>
          </div>
        </section>

        {/* 5. Mony. TODO(time): conversas reais aprovadas para mostrar a resposta. */}
        <section className="v2-mony" data-theme="dark">
          <div className="container v2-mony__grid">
            <div>
              <p className="eyebrow">Mony, a IA do MoneySystem</p>
              <h2>Pergunte à sua empresa pelo WhatsApp.</h2>
              <p>
                A Mony consulta os dados do seu MoneySystem e responde no WhatsApp. Quem atende
                você continua sendo gente: a Mony é um recurso do sistema, não o suporte.
              </p>
              <p className="v2-mony__plans"><Icon name="sparkles" size={16} />Nos planos Diamante e Distribuidoras</p>
            </div>
            <figure className="mony-chat" aria-label="Exemplos de pergunta para a Mony">
              <figcaption>Exemplos de pergunta</figcaption>
              <p className="mony-chat__bubble">Mony, quanto vendi hoje?</p>
              <p className="mony-chat__bubble">Quais contas vencem esta semana?</p>
              <p className="mony-chat__typing" aria-hidden="true"><i /><i /><i /></p>
            </figure>
          </div>
        </section>

        {/* 6. Segmentos. */}
        <section className="v2-segments section">
          <div className="container">
            <div className="v2-heading">
              <p className="eyebrow eyebrow--ink">Segmentos</p>
              <h2>Sua empresa tem um jeito próprio de funcionar. O sistema acompanha.</h2>
            </div>
          </div>
          <ul className="segment-rail" aria-label="Soluções por segmento">
            {segments.map((segment) => (
              <li key={segment.href} style={{ "--hue": segment.hue } as CSSProperties}>
                <a href={segment.href}>
                  <span className="segment-rail__icon"><Icon name={segment.icon} size={22} /></span>
                  <strong>{segment.label}</strong>
                  <span>{segment.story}</span>
                  <ArrowIcon />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Prova, migração e quem te atende. */}
        <section className="v2-trust section">
          <div className="container v2-trust__grid">
            <blockquote className="v2-case">
              <p className="eyebrow eyebrow--ink">Caso real</p>
              <p className="v2-case__quote">
                A LunarFilm, no mercado de películas desde 1990, migrou para o MoneySystem e passou a ver
                clientes, materiais e serviços no mesmo lugar.
              </p>
              <footer>
                <p>A LunarFilm faz parte do mesmo grupo do MoneySystem.</p>
                <a className="text-link" href="/blog/2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem">
                  Ler a história da LunarFilm <ArrowIcon />
                </a>
              </footer>
            </blockquote>
            <div className="v2-migration">
              <h2>Você muda de sistema. Seus dados vêm junto.</h2>
              <ol>
                <li><strong>Conhecemos sua operação.</strong> Uma reunião completa e sem custo mostra o sistema no seu caso.</li>
                <li><strong>Levamos o que já é seu.</strong> Produtos, clientes e lançamentos financeiros vêm sem custo adicional.</li>
                <li><strong>Você fala com uma pessoa.</strong> O suporte é feito pela nossa equipe, pelo WhatsApp.</li>
              </ol>
              <SupportStatus />
              <div className="button-row">
                <WhatsAppCta message={HOME_WHATSAPP_MESSAGE} cta="home-migracao">Agendar minha reunião sem custo</WhatsAppCta>
                <a className="text-link" href="/ajuda">Central de Ajuda <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Planos + FAQ. */}
        <section className="pricing-section section" id="planos">
          <div className="container">
            <div className="v2-heading v2-heading--center">
              <p className="eyebrow eyebrow--ink">Planos</p>
              <h2>Escolha pelo momento da sua empresa.</h2>
            </div>
            <Pricing />
          </div>
        </section>

        <section className="faq-section section">
          <div className="container faq-section__grid">
            <div className="v2-heading">
              <p className="eyebrow eyebrow--ink">Dúvidas</p>
              <h2>Respostas diretas. Sem letra pequena.</h2>
              <p>
                Ficou alguma dúvida? Uma pessoa da nossa equipe responde pelo WhatsApp.{" "}
                <a className="text-link" href="/seguranca">Como cuidamos dos seus dados <ArrowIcon /></a>
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span className="disclosure-symbol" aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Fechamento (pico 3). */}
        <section className="v2-final" data-theme="dark">
          <div className="liquid" aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => <i key={index} style={{ "--n": index } as CSSProperties} />)}
          </div>
          <div className="container v2-final__inner">
            <div>
              <h2>Você cuida do negócio. O MoneySystem coloca a rotina em ordem.</h2>
              <p>Conheça o sistema, tire suas dúvidas e veja como mudar sem recadastrar tudo.</p>
              <div className="v2-final__cta">
                <i className="v2-final__fio" aria-hidden="true" />
                <WhatsAppCta message={HOME_WHATSAPP_MESSAGE} cta="home-final">Quero conhecer o MoneySystem</WhatsAppCta>
              </div>
            </div>
            <figure className="home-conversation v2-final__chat">
              <figcaption>A mensagem que você vai enviar</figcaption>
              <blockquote><p>{HOME_WHATSAPP_MESSAGE}</p></blockquote>
              <p>Quem responde é uma pessoa da nossa equipe.</p>
            </figure>
          </div>
        </section>

        {/* Conhecimento: linha compacta antes do rodapé. */}
        <nav className="v2-guides" aria-label="Guias">
          <div className="container v2-guides__inner">
            <p>Guias para escolher com clareza</p>
            <ul>
              {guides.map(({ title, href, post }) => (
                <li key={href}>
                  <a href={href}>
                    <Icon name="book-open" size={18} />
                    <span>{title}</span>
                    {post && href !== "/erp" ? <small>{readingMinutes(post)} min</small> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* CTA fixo no celular: sticky no fim do main, some sozinho ao chegar no rodapé. */}
        <div className="sticky-cta">
          <WhatsAppCta message={HOME_WHATSAPP_MESSAGE} className="button button--primary button--full" cta="sticky">
            Falar com a equipe no WhatsApp
          </WhatsAppCta>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
