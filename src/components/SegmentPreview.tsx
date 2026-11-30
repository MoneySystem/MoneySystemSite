import { DashboardBar } from "@/components/DashboardPreview";

type SegmentExample = {
  title: string;
  record: string;
  details: [string, string][];
};

const examples: Partial<Record<string, SegmentExample>> = {
  automotivo: {
    title: "Agenda da oficina",
    record: "OS #1048",
    details: [
      ["Atendimento", "Instalação de película"],
      ["Agenda", "05/12 às 14h"],
      ["Ordem de serviço", "Agendada"],
      ["Materiais", "Película e insumos"],
    ],
  },
  oficinas: {
    title: "Ordens de serviço",
    record: "OS #1048",
    details: [
      ["Serviço", "Revisão preventiva"],
      ["Prazo", "05/12 às 16h"],
      ["Peças", "Filtro e óleo"],
      ["Execução", "Em andamento"],
    ],
  },
  autopecas: {
    title: "Pedidos de venda",
    record: "Pedido #1048",
    details: [
      ["Produto", "Filtro de cabine"],
      ["Quantidade", "2 unidades"],
      ["Estoque", "Saída registrada"],
      ["Faturamento", "Aguardando emissão"],
    ],
  },
  "peliculas-e-ppf": {
    title: "Agenda de instalação",
    record: "OS #1048",
    details: [
      ["Serviço", "Aplicação de PPF frontal"],
      ["Agendamento", "05/12 às 9h"],
      ["Materiais", "Vinculados à ordem"],
      ["Garantia", "A registrar na entrega"],
    ],
  },
  "prestadores-de-servico": {
    title: "Acompanhamento de serviços",
    record: "OS #1048",
    details: [
      ["Atendimento", "Manutenção programada"],
      ["Agenda", "05/12 às 10h"],
      ["Ordem de serviço", "Em execução"],
      ["Financeiro", "A faturar"],
    ],
  },
  comercio: {
    title: "Vendas no balcão",
    record: "Venda #1048",
    details: [
      ["Produtos", "2 itens"],
      ["Estoque", "Saída registrada"],
      ["Nota fiscal", "Emitida"],
      ["Recebimento", "Pix"],
    ],
  },
  distribuidoras: {
    title: "Pedidos e entregas",
    record: "Pedido #1048",
    details: [
      ["Estoque", "Separação concluída"],
      ["Faturamento", "Nota emitida"],
      ["Rota", "Rota 03"],
      ["Entrega", "Em trânsito"],
    ],
  },
  "pequenas-empresas": {
    title: "Operação do dia",
    record: "Pedido #1048",
    details: [
      ["Vendas", "Pedido confirmado"],
      ["Estoque", "Itens baixados"],
      ["Documento fiscal", "A emitir"],
      ["Financeiro", "Recebimento a confirmar"],
    ],
  },
  "medias-empresas": {
    title: "Acompanhamento da operação",
    record: "Pedido #1048",
    details: [
      ["Pedido", "Em separação"],
      ["Estoque", "Itens reservados"],
      ["Financeiro", "Recebimento previsto"],
      ["Relatórios", "Consulta do resultado"],
    ],
  },
  graficas: {
    title: "Orçamentos e produção",
    record: "OS #1048",
    details: [
      ["Trabalho", "Impressão de banner"],
      ["Material", "Lona 440 g"],
      ["Produção", "Em execução"],
      ["Entrega", "05/12"],
    ],
  },
  "lojas-de-moveis": {
    title: "Carteira de pedidos",
    record: "Pedido #1048",
    details: [
      ["Produto", "Armário planejado"],
      ["Pedido", "Confirmado"],
      ["Estoque", "Itens vinculados"],
      ["Financeiro", "Entrada recebida"],
    ],
  },
  joalherias: {
    title: "Vendas e estoque",
    record: "Venda #1048",
    details: [
      ["Produto", "Corrente de prata"],
      ["Estoque", "Saída registrada"],
      ["Nota fiscal", "Emitida"],
      ["Recebimento", "Confirmado"],
    ],
  },
};

export function SegmentPreview({ slug }: { slug: string }) {
  const example = examples[slug];
  if (!example) return null;

  return (
    <figure className="demo-screen demo-segment">
      <div className="demo-screen__frame">
        <DashboardBar label="MoneySystem / Operação" />
        <div className="demo-widget__body">
          <div className="demo-widget__heading">
            <strong>{example.title}</strong>
            <span>{example.record}</span>
          </div>
          <dl className="demo-segment__details">
            {example.details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <figcaption>Exemplo ilustrativo com dados fictícios.</figcaption>
    </figure>
  );
}
