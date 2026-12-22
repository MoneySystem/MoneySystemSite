import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ArrowIcon } from "@/components/ArrowIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SegmentPreview } from "@/components/SegmentPreview";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { automotiveSegment, segmentAccent } from "@/content/solutions";
import { servicePageSchema } from "@/lib/schema";
import {
  AUTOMOTIVE_WHATSAPP_MESSAGE,
  MEASURED_RESPONSE_TIME,
} from "@/lib/site";

// Prazo de resposta só aparece quando o time medir (src/lib/site.ts). Até lá, nada de "até 5 min".
const responseClaim = MEASURED_RESPONSE_TIME
  ? `Primeira resposta em ${MEASURED_RESPONSE_TIME}`
  : null;

export const metadata: Metadata = {
  title: "Sistema para oficinas, autopeças, películas e PPF",
  description:
    "Organize orçamento, ordem de serviço, peças, estoque, nota, garantia e financeiro no MoneySystem. Migração gratuita e suporte humano.",
  alternates: { canonical: "/solucoes/automotivo" },
};

const flow = [
  {
    number: "01",
    title: "Cliente e orçamento",
    text: "Registre o atendimento, o veículo e prepare o orçamento.",
  },
  {
    number: "02",
    title: "Ordem de serviço",
    text: "Organize serviços, responsáveis, agenda e prazos.",
  },
  {
    number: "03",
    title: "Peças e materiais",
    text: "Vincule os itens usados e acompanhe a movimentação do estoque.",
  },
  {
    number: "04",
    title: "Execução",
    text: "Mantenha a equipe alinhada sobre o que está em andamento.",
  },
  {
    number: "05",
    title: "Nota e garantia",
    text: "Conclua com os documentos e registros necessários.",
  },
  {
    number: "06",
    title: "Financeiro",
    text: "Acompanhe recebimentos, despesas e o resultado da operação.",
  },
];

const automotiveFaq = [
  {
    question: "Atende oficina e loja de peças?",
    answer:
      "Sim. O MoneySystem organiza operações com produtos, serviços ou os dois no mesmo atendimento.",
  },
  {
    question: "Consigo controlar peças e materiais usados no serviço?",
    answer:
      "O sistema reúne produtos, estoque e ordens de serviço para manter essas informações ligadas à operação.",
  },
  {
    question: "Posso manter o histórico do cliente e do veículo?",
    answer:
      "Sim. Clientes, atendimentos, produtos, serviços e registros relacionados permanecem centralizados.",
  },
  {
    question: "Vocês migram meus cadastros atuais?",
    answer:
      "Sim. Na contratação, produtos, clientes e lançamentos financeiros são migrados sem custo adicional.",
  },
  {
    question: "Posso emitir nota fiscal?",
    answer:
      "Sim, a partir do plano Ouro. A reunião inicial confirma o cenário fiscal da empresa.",
  },
  {
    question: "O atendimento é humano?",
    answer:
      "Sim. O suporte é feito por pessoas da equipe MoneySystem, pelos canais oficiais de atendimento.",
  },
];

export default function AutomotiveSolutionPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="conteudo"
        className="segment-page"
        style={{ "--acc": segmentAccent(automotiveSegment.accentHue) } as CSSProperties}
      >
        <section className="solution-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Início", href: "/" },
                { label: "Soluções", href: "/solucoes" },
                { label: "Automotivo" },
              ]}
            />
            <div className="solution-hero__grid">
              <div className="solution-hero__content">
                <div className="segment-badge">
                  <span className="segment-badge__tile" aria-hidden="true">
                    <Icon name={automotiveSegment.icon} size={24} />
                  </span>
                  <p className="eyebrow eyebrow--bright segment-eyebrow">
                    Gestão para o setor automotivo
                  </p>
                </div>
                <h1>
                  Seu negócio automotivo, do orçamento ao caixa, em ordem.
                </h1>
                <p>
                  Organize clientes, veículos, peças, estoque, serviços, ordens,
                  notas fiscais, garantias e financeiro no mesmo sistema.
                </p>
                <p className="segment-story">
                  <Icon name="clock" size={16} />
                  <span>{automotiveSegment.story}</span>
                </p>
                <WhatsAppCta
                  message={AUTOMOTIVE_WHATSAPP_MESSAGE}
                  cta="solucao-automotivo-hero"
                >
                  Falar com um especialista automotivo
                </WhatsAppCta>
                <ul className="hero__trust">
                  <li>Reunião completa, sem custo</li>
                  <li>Migração gratuita</li>
                  <li>{responseClaim ?? "Suporte feito por pessoas"}</li>
                </ul>
              </div>
              <div>
                <SegmentPreview slug="automotivo" />
                <p className="solution-hero__mobile-note">Acompanhe a operação também pelo celular.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="knowledge-related section section--warm">
          <div className="container">
            <div className="knowledge-section-heading">
              <div>
                <p className="eyebrow">Escolha a operação</p>
                <h2>Aprofunde o conteúdo do seu segmento automotivo.</h2>
              </div>
              <Link className="text-link" href="/solucoes">
                Ver todas as soluções <ArrowIcon />
              </Link>
            </div>
            <div className="knowledge-related__grid">
              {[
                {
                  href: "/solucoes/oficinas",
                  title: "Oficinas",
                  text: "Ordem de serviço, peças, agenda e financeiro.",
                },
                {
                  href: "/solucoes/autopecas",
                  title: "Autopeças",
                  text: "Produtos, estoque, vendas, nota e recebimento.",
                },
                {
                  href: "/solucoes/peliculas-e-ppf",
                  title: "Películas e PPF",
                  text: "Veículo, aplicação, materiais, garantia e caixa.",
                },
              ].map((item) => (
                <Link href={item.href} key={item.href}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span>
                    Abrir solução <ArrowIcon />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="automotive-recognition section">
          <div className="container automotive-recognition__grid">
            <SectionHeading
              eyebrow="A operação corre"
              title="A informação precisa acompanhar."
              description={
                <p>
                  Um orçamento aprovado altera a agenda. Uma peça usada altera
                  o estoque. Um serviço concluído precisa chegar à nota, à
                  garantia e ao financeiro.
                </p>
              }
            />
            <ul className="automotive-audiences">
              {[
                "Autopeças e acessórios",
                "Oficinas e mecânicas",
                "Centros automotivos",
                "Insulfilm e películas",
                "PPF e estética automotiva",
                "Serviços ligados a veículos",
              ].map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="automotive-flow section section--warm">
          <div className="container">
            <SectionHeading
              eyebrow="A operação inteira"
              title="Cada etapa continua de onde a anterior terminou."
              description={
                <p>
                  O trabalho deixa de ser uma sequência de conferências e passa
                  a ter um fluxo comum para toda a equipe.
                </p>
              }
            />
            <div className="flow-grid">
              {flow.map((item) => (
                <article key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="automotive-benefits section">
          <div className="container">
            <SectionHeading
              eyebrow="Menos conferência"
              title="Mais clareza sobre o que está acontecendo."
            />
            <div className="benefit-editorial">
              <article>
                <span>Estoque</span>
                <h3>O material acompanha o serviço.</h3>
                <p>
                  Saiba o que entrou, o que foi usado e o que precisa ser
                  reposto.
                </p>
              </article>
              <article>
                <span>Histórico</span>
                <h3>O atendimento não fica preso em conversas antigas.</h3>
                <p>
                  Consulte clientes, veículos, serviços, produtos e garantias.
                </p>
              </article>
              <article>
                <span>Equipe</span>
                <h3>Agenda, ordens e responsáveis alinhados.</h3>
                <p>
                  Veja o que está programado, em andamento e pronto para
                  entregar.
                </p>
              </article>
              <article>
                <span>Resultado</span>
                <h3>Movimento não é a mesma coisa que lucro.</h3>
                <p>
                  Acompanhe financeiro e DRE para entender o resultado real.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="automotive-mony section">
          <div className="container automotive-mony__grid">
            <div>
              <p className="eyebrow eyebrow--purple">
                Mony no setor automotivo
              </p>
              <h2>Pergunte sobre sua empresa pelo WhatsApp.</h2>
              <p>
                A Mony consulta os dados da operação no MoneySystem e responde
                perguntas de gestão com contexto.
              </p>
              <span className="mony-badge">
                Planos Diamante e Distribuidoras
              </span>
            </div>
            <div className="automotive-mony__question">
              <small>Exemplo ilustrativo</small>
              <p>“Quanto tive de gastos com materiais neste mês?”</p>
              <span>
                A resposta pode ser detalhada por categoria para apoiar sua
                análise.
              </span>
            </div>
          </div>
        </section>

        <section className="migration-section section">
          <div className="container">
            <SectionHeading
              eyebrow="Seus cadastros não ficam para trás"
              title="Nós preparamos a mudança com você."
              description={
                <p>
                  Ao contratar, migramos gratuitamente seus produtos, clientes
                  e lançamentos financeiros. Na reunião completa e sem custo,
                  entendemos como a empresa trabalha e organizamos a
                  implantação.
                </p>
              }
            />
            <div className="automotive-migration-facts">
              <div>
                <strong>Produtos</strong>
                <span>Cadastros levados para o novo sistema</span>
              </div>
              <div>
                <strong>Clientes</strong>
                <span>Cadastros preparados pela nossa equipe</span>
              </div>
              <div>
                <strong>Financeiro</strong>
                <span>Lançamentos preparados pela nossa equipe</span>
              </div>
              <div>
                <strong>Atendimento</strong>
                <span>
                  {responseClaim
                    ? `Suporte feito por pessoas · ${responseClaim.toLowerCase()}`
                    : "Suporte feito por pessoas da equipe"}
                </span>
              </div>
            </div>
            <WhatsAppCta
              message={AUTOMOTIVE_WHATSAPP_MESSAGE}
              cta="solucao-automotivo-migracao"
            >
              Agendar minha reunião sem custo
            </WhatsAppCta>
          </div>
        </section>

        <section className="automotive-case section section--warm">
          <div className="container automotive-case__grid">
            <div className="case-section__index">
              <span>1990</span>
              <p>início da LunarFilm</p>
            </div>
            <div>
              <p className="eyebrow">História do setor</p>
              <h2>
                LunarFilm: uma empresa consolidada e uma mudança na gestão.
              </h2>
              <p>
                Veja como uma empresa do mercado de películas modernizou a
                rotina com o MoneySystem. A LunarFilm faz parte do mesmo grupo
                do MoneySystem.
              </p>
              <Link
                className="text-link"
                href="/blog/2025-08-22-lunarfilm-35-anos-transformacao-gestao-moneysystem"
              >
                Conhecer o case <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className="faq-section section">
          <div className="container faq-section__grid">
            <SectionHeading
              eyebrow="Dúvidas do setor"
              title="O que vale confirmar antes da implantação."
            />
            <div className="faq-list">
              {automotiveFaq.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta section">
          <div className="container final-cta__inner open-frame">
            <p className="eyebrow eyebrow--bright">
              Uma conversa, sem compromisso
            </p>
            <h2>Veja como o MoneySystem se encaixa na sua operação.</h2>
            <p>
              Conheça o sistema de ponta a ponta e tire suas dúvidas com uma
              pessoa da nossa equipe.
            </p>
            <WhatsAppCta
              message={AUTOMOTIVE_WHATSAPP_MESSAGE}
              cta="solucao-automotivo-final"
              className="button button--light"
            >
              Falar com especialista automotivo
            </WhatsAppCta>
            <small>
              Reunião sem custo · migração gratuita
              {responseClaim ? ` · ${responseClaim.toLowerCase()}` : null}
            </small>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={servicePageSchema({
          path: "/solucoes/automotivo",
          name: "MoneySystem para o setor automotivo",
          description:
            "Sistema de gestão para oficinas, autopeças, películas, PPF e serviços ligados a veículos.",
          serviceType:
            "Sistema de gestão para oficinas, autopeças, películas e PPF",
          audience: [
            "Oficinas",
            "Autopeças",
            "Centros automotivos",
            "Empresas de películas e PPF",
          ],
          breadcrumbs: [
            { name: "Início", path: "/" },
            { name: "Soluções", path: "/solucoes" },
            { name: "Automotivo" },
          ],
          faqs: automotiveFaq,
        })}
      />
    </>
  );
}
