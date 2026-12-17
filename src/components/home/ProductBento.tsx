import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";

import { Icon, type IconName } from "@/components/Icon";
import { ProductScreen } from "@/components/ProductScreen";

import agenda from "../../../public/images/ordem/agenda.webp";
import dre from "../../../public/images/ordem/dre.webp";
import mobile from "../../../public/images/ordem/mobile.webp";

type Hotspot = { x: number; y: number; title: string; text: string };

type Tile = {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  href: string;
  screen?: { src: StaticImageData; alt: string; sizes: string; mobile?: boolean };
  hotspots?: Hotspot[];
  size?: "large" | "tall";
};

const tiles: Tile[] = [
  {
    id: "dre",
    icon: "chart",
    title: "Financeiro e DRE",
    text: "Faturamento, custo, despesas e lucro do período, sem montar planilha.",
    href: "/recursos/fluxo-de-caixa-e-dre",
    size: "large",
    screen: { src: dre, alt: "Tela real do DRE do MoneySystem com faturamento, CMV, lucro e evolução mensal", sizes: "(max-width: 820px) 92vw, 760px" },
    hotspots: [
      { x: 20, y: 21, title: "Escolha o período", text: "Compare meses ou um intervalo qualquer em dois cliques." },
      { x: 14, y: 40, title: "Quanto entrou", text: "Faturamento das vendas e ordens de serviço do período." },
      { x: 38, y: 70, title: "Quanto sobrou", text: "Lucro líquido já descontando custo da mercadoria e despesas." },
      { x: 76, y: 52, title: "Para onde está indo", text: "Receitas, despesas e lucro mês a mês no mesmo gráfico." },
    ],
  },
  {
    id: "app",
    icon: "smartphone",
    title: "No celular",
    text: "Os atalhos e os números do dia na palma da mão.",
    href: "/recursos/clientes-e-vendas",
    size: "tall",
    screen: { src: mobile, alt: "Tela real do MoneySystem no celular, com atalhos e estatísticas", sizes: "(max-width: 820px) 70vw, 300px", mobile: true },
    hotspots: [
      { x: 50, y: 27, title: "Atalhos", text: "Clientes, produtos, pedidos, DRE, NF-e e financeiro a um toque." },
      { x: 50, y: 80, title: "O dia em números", text: "Faturamento do dia e do mês sem abrir relatório." },
    ],
  },
  {
    id: "agenda",
    icon: "calendar",
    title: "Agenda e ordens de serviço",
    text: "Compromissos, serviços e status no mesmo calendário.",
    href: "/recursos/ordem-de-servico",
    screen: { src: agenda, alt: "Tela real da agenda do MoneySystem em visão mensal", sizes: "(max-width: 820px) 92vw, 560px" },
    hotspots: [
      { x: 77, y: 30, title: "O dia cheio", text: "Quando há muitos itens, o dia mostra quantos faltam ver." },
      { x: 16, y: 91, title: "Filtro por status", text: "Veja só o que está pendente, em andamento ou concluído." },
    ],
  },
  { id: "estoque", icon: "package", title: "Estoque", text: "Saídas ligadas à venda e aviso antes de faltar.", href: "/recursos/controle-de-estoque" },
  { id: "nota", icon: "receipt", title: "Nota fiscal", text: "A nota sai do pedido, sem redigitar.", href: "/recursos/emissao-de-nota-fiscal" },
  { id: "contas", icon: "wallet", title: "Contas a pagar e receber", text: "O que vence, o que entrou e o que está atrasado.", href: "/recursos/controle-financeiro" },
];

/** Produto real em bento. Hotspots com <details name> (só um aberto por tela), zero JS. */
export function ProductBento() {
  return (
    <div className="bento">
      {tiles.map((tile) => (
        <article className="bento__tile" data-size={tile.size} key={tile.id}>
          <div className="bento__copy">
            <span className="bento__icon"><Icon name={tile.icon} size={22} /></span>
            <h3><a href={tile.href}>{tile.title}</a></h3>
            <p>{tile.text}</p>
          </div>
          {tile.screen ? (
            <div className="bento__screen" data-mobile={tile.screen.mobile ? "" : undefined}>
              <ProductScreen
                src={tile.screen.src}
                alt={tile.screen.alt}
                sizes={tile.screen.sizes}
                className={tile.screen.mobile ? "product-screen--mobile" : undefined}
              />
              {tile.hotspots?.map((spot, index) => (
                <details
                  className="hotspot"
                  name={`tour-${tile.id}`}
                  key={spot.title}
                  style={{ "--x": `${spot.x}%`, "--y": spot.y / 100 } as CSSProperties}
                >
                  <summary aria-label={`Ponto ${index + 1}: ${spot.title}`}>
                    <span aria-hidden="true">{index + 1}</span>
                  </summary>
                  <div className="hotspot__tip" data-side={spot.x > 62 ? "left" : spot.x >= 38 ? "below" : "right"}>
                    <strong>{spot.title}</strong>
                    <p>{spot.text}</p>
                  </div>
                </details>
              ))}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}
