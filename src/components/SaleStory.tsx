import type { ReactNode } from "react";
import { SaleStoryMotion } from "@/components/SaleStoryMotion";
import "./sale-story.css";

const total = "R$\u00a01.240,00";

function Record({
  module, title, children,
}: { module: string; title: string; children: ReactNode }) {
  return (
    <div className="flow-record">
      <div className="flow-record__bar">
        <span aria-hidden="true"><i /><i /><i /></span>
        {module}
      </div>
      <div className="flow-record__body">
        <p className="flow-record__title">{title}</p>
        {children}
      </div>
    </div>
  );
}

function Status({ before, after, positive = false }: {
  before: string; after: string; positive?: boolean;
}) {
  return (
    <p className="flow-status">
      <span className="flow-status__before">{before}</span>
      <span className="flow-status__arrow" aria-hidden="true">→</span>
      <strong className={positive ? "flow-status__positive" : ""}>{after}</strong>
    </p>
  );
}

const steps = [
  {
    title: "A venda acontece",
    record: (
      <Record module="Pedidos de Venda" title="Pedido de venda #1048">
        <dl className="flow-facts">
          <div><dt>Cliente</dt><dd>Gráfica Exemplo Ltda.</dd></div>
          <div><dt>Itens</dt><dd>2 itens</dd></div>
          <div><dt>Total do pedido</dt><dd>{total}</dd></div>
        </dl>
      </Record>
    ),
  },
  {
    title: "O estoque acompanha",
    record: (
      <Record module="Produtos / Estoque" title="Lona 440 g">
        <dl className="flow-facts">
          <div><dt>Saída vinculada ao pedido #1048</dt><dd>−12 m²</dd></div>
          <div>
            <dt>Saldo em estoque</dt>
            <dd className="flow-stock__value">
              <span className="flow-stock__before">38 m²</span>
              <span className="flow-stock__arrow" aria-hidden="true"> → </span>
              <span className="flow-stock__after">26 m²</span>
            </dd>
          </div>
        </dl>
        <div className="flow-stock" aria-hidden="true"><span /></div>
      </Record>
    ),
  },
  {
    title: "A nota fica no fluxo",
    record: (
      <Record module="Notas Fiscais" title="NF-e do pedido #1048">
        <dl className="flow-facts">
          <div><dt>Chave de acesso</dt><dd>4126 •••• •••• 0001</dd></div>
        </dl>
        <Status before="Em digitação" after="Autorizada" />
      </Record>
    ),
  },
  {
    title: "O recebimento não some",
    record: (
      <Record module="Financeiro" title="Contas a receber">
        <dl className="flow-facts">
          <div><dt>Pix · vence 05/12</dt><dd>{total}</dd></div>
        </dl>
        <Status before="A receber" after="Recebido" positive />
      </Record>
    ),
  },
  {
    title: "O resultado aparece",
    record: (
      <Record module="Financeiro / DRE" title="DRE do mês">
        <dl className="flow-facts">
          <div><dt>Receita</dt><dd className="flow-value">+{total}</dd></div>
        </dl>
        <div className="flow-chart" role="img" aria-label="A receita do mês sobe após o recebimento">
          <span className="flow-chart__history" />
          <span className="flow-chart__latest" />
        </div>
      </Record>
    ),
  },
];

export function SaleStory() {
  return (
    <SaleStoryMotion>
      <div className="container home-flow__sticky">
        <div className="flow-intro">
          <h2 id="flow-title">Você registra uma vez. O restante deixa de se perder pelo caminho.</h2>
          <p>Uma parte da empresa atualiza a próxima. Menos repetição, menos conferência e uma visão mais clara do resultado.</p>
        </div>
        <ol className="flow-steps">
          {steps.map(({ title, record }) => (
            <li key={title}>
              <h3>{title}</h3>
              {record}
            </li>
          ))}
        </ol>
        <p className="flow-caption">Exemplo ilustrativo com dados fictícios.</p>
      </div>
    </SaleStoryMotion>
  );
}
