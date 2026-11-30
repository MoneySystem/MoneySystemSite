import type { CSSProperties } from "react";
import "./dashboard-preview.css";

const modules = [
  { title: "Vendas", line: "12 pedidos no mês", tone: "blue" },
  { title: "Estoque", line: "26 m² de Lona 440 g", tone: "mint" },
  { title: "Financeiro", line: "3 contas a vencer", tone: "amber" },
];

const movements = [
  { date: "05/12", title: "Pedido #1048", status: "Recebido", amount: "R$\u00a01.240,00", received: true },
  { date: "07/12", title: "Reposição de estoque", status: "Em aberto", amount: "R$\u00a0680,00" },
  { date: "09/12", title: "Serviços", status: "A vencer", amount: "R$\u00a0450,00" },
];

export function DashboardBar({ label }: { label: string }) {
  return (
    <div className="demo-screen__top">
      <span className="demo-screen__dots" aria-hidden="true"><i /><i /><i /></span>
      <span>{label}</span>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <figure className="demo-screen demo-dashboard home-hero__visual">
      <div className="demo-screen__frame">
        <DashboardBar label="MoneySystem / Dashboard" />
        <div className="demo-dashboard__layout">
          <div className="demo-dashboard__sidebar" aria-hidden="true">
            <span className="demo-dashboard__brand"><i />MoneySystem</span>
            <ul>
              <li>Visão geral</li>
              <li>Pedidos de venda</li>
              <li>Produtos</li>
              <li>Notas fiscais</li>
              <li>Financeiro</li>
            </ul>
          </div>
          <div className="demo-dashboard__main">
            <div className="demo-dashboard__heading">
              <div>
                <p>Dashboard</p>
                <strong>Visão geral</strong>
              </div>
              <span>Dezembro de 2026</span>
            </div>
            <ul className="demo-dashboard__modules">
              {modules.map(({ title, line, tone }) => (
                <li key={title} data-tone={tone}>
                  <strong>{title}</strong>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="demo-dashboard__details">
              <div className="demo-dashboard__chart">
                <p>Recebimentos no mês</p>
                <strong className="demo-positive">R$&nbsp;6.480,00</strong>
                <div className="demo-chart" role="img" aria-label="Evolução dos recebimentos nas quatro semanas do mês">
                  {[36, 58, 49, 86].map((height) => (
                    <i key={height} style={{ "--bar-height": height + "%" } as CSSProperties} />
                  ))}
                </div>
                <div className="demo-chart__labels" aria-hidden="true"><span>Sem. 1</span><span>Sem. 2</span><span>Sem. 3</span><span>Sem. 4</span></div>
              </div>
              <div className="demo-dashboard__activity">
                <p>Atividade recente</p>
                <dl>
                  <div><dt>Pedido #1048</dt><dd>Recebido via Pix</dd></div>
                  <div><dt>Lona 440 g</dt><dd>Saída de 12 m²</dd></div>
                  <div><dt>NF-e do pedido #1048</dt><dd>Autorizada</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption>A informação acompanha você onde o trabalho acontece. Exemplo ilustrativo com dados fictícios.</figcaption>
    </figure>
  );
}

export function FinancePreview() {
  return (
    <figure className="demo-screen demo-widget">
      <div className="demo-screen__frame">
        <DashboardBar label="Financeiro / Contas a vencer" />
        <div className="demo-widget__body">
          <div className="demo-widget__heading">
            <strong>Próximos vencimentos</strong>
            <span>Dezembro</span>
          </div>
          <table>
            <caption className="visually-hidden">Lançamentos de exemplo</caption>
            <thead>
              <tr><th scope="col">Data</th><th scope="col">Lançamento</th><th scope="col">Status</th><th scope="col">Valor</th></tr>
            </thead>
            <tbody>
              {movements.map(({ date, title, status, amount, received }) => (
                <tr key={date}>
                  <td>{date}</td>
                  <th scope="row">{title}</th>
                  <td><span className={received ? "demo-status demo-status--received" : "demo-status"}>{status}</span></td>
                  <td>{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption>Exemplo ilustrativo com dados fictícios.</figcaption>
    </figure>
  );
}

export function OverviewPreview() {
  return (
    <figure className="demo-screen demo-widget">
      <div className="demo-screen__frame">
        <DashboardBar label="Dashboard / Indicadores" />
        <div className="demo-widget__body">
          <div className="demo-widget__heading">
            <strong>Resumo da operação</strong>
            <span>Dezembro</span>
          </div>
          <dl className="demo-overview">
            <div data-tone="blue"><dt>Pedidos no mês</dt><dd>12</dd></div>
            <div data-tone="mint"><dt>Produtos ativos</dt><dd>28</dd></div>
            <div data-tone="amber"><dt>Contas a vencer</dt><dd>3</dd></div>
          </dl>
        </div>
      </div>
      <figcaption>Exemplo ilustrativo com dados fictícios.</figcaption>
    </figure>
  );
}
