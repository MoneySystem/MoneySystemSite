import type { CSSProperties } from "react";

import { CountUp } from "@/components/home/CountUp";

type Fragment = {
  source: string;
  label: string;
  amount: number;
  status: "recebido" | "a-receber" | "a-vencer";
  /** Posição de partida na bagunça (desktop), relativa à linha final. */
  dx: number;
  dy: number;
  r: number;
};

// Dados fictícios. A soma é o "Saldo previsto" mostrado no fim do roteiro.
const fragments: Fragment[] = [
  { source: "Caderno", label: "Fiado do João", amount: 1240, status: "a-receber", dx: -40, dy: -150, r: -8 },
  { source: "WhatsApp", label: "Pix da OS #318", amount: 2150, status: "recebido", dx: 170, dy: -120, r: 7 },
  { source: "Post-it", label: "Boleto do fornecedor, vence sexta", amount: -3870, status: "a-vencer", dx: 150, dy: 40, r: 5 },
  { source: "Planilha", label: "Venda no balcão", amount: 860, status: "recebido", dx: 230, dy: 110, r: -6 },
  { source: "E-mail", label: "Pedido #1048", amount: 4680, status: "a-receber", dx: -30, dy: 190, r: 4 },
];

const total = fragments.reduce((sum, item) => sum + item.amount, 0);
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const statusLabel = { recebido: "Recebido", "a-receber": "A receber", "a-vencer": "A vencer" };

/**
 * Pico 1 da home: valores soltos em caderno, post-it e WhatsApp encaixam no painel e somam.
 * O HTML do servidor é o estado final; o CSS parte da bagunça com `animation-fill-mode: backwards`.
 */
export function HeroChaos() {
  return (
    <figure className="hero-ledger" aria-labelledby="hero-ledger-caption">
      <div className="hero-ledger__frame">
        <div className="hero-ledger__bar">
          <span aria-hidden="true"><i /><i /><i /></span>
          MoneySystem / Financeiro
        </div>
        <div className="hero-ledger__head">
          <p>Lançamentos da semana</p>
          <span>Origem</span>
        </div>
        <ul className="hero-ledger__list">
          {fragments.map((item, index) => (
            <li
              key={item.label}
              className="frag"
              data-status={item.status}
              style={{ "--dx": `${item.dx}px`, "--dy": `${item.dy}px`, "--r": `${item.r}deg`, "--i": index } as CSSProperties}
            >
              <span className="frag__label">{item.label}</span>
              <span className="frag__source">{item.source}</span>
              <strong className="frag__amount">{brl.format(item.amount)}</strong>
              <span className="frag__stamp">{statusLabel[item.status]}</span>
            </li>
          ))}
        </ul>
        <div className="hero-ledger__total">
          <span>Saldo previsto</span>
          <strong><CountUp value={total} delay={1800} /></strong>
        </div>
        <i className="hero-fio" aria-hidden="true" />
      </div>
      <figcaption id="hero-ledger-caption">Exemplo com dados fictícios: o que estava no caderno, no post-it e no WhatsApp, lançado e somado.</figcaption>
    </figure>
  );
}
