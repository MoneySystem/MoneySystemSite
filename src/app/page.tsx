import type { Metadata } from "next";

import { HomeV1 } from "@/app/_home/HomeV1";
import { HomeV2 } from "@/app/_home/HomeV2";
import { JsonLd } from "@/components/JsonLd";
import { annualBillingMonths, faqs, plans } from "@/content/home";
import { absoluteUrl } from "@/lib/site";
import {
  combineSchemaGraphs,
  faqSchema,
  ORGANIZATION_ID,
  SOFTWARE_ID,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Sistema de gestão empresarial (ERP) | MoneySystem",
  description:
    "Organize financeiro, estoque, vendas, notas fiscais, serviços e equipe. Teste grátis em qualquer plano, migração sem custo e suporte feito por pessoas.",
  alternates: { canonical: "/" },
};

// Rollback da home nova: NEXT_PUBLIC_HOME_V2=0 no ambiente volta para a versão anterior.
const useHomeV2 = process.env.NEXT_PUBLIC_HOME_V2 !== "0";

export default function HomePage() {
  return (
    <>
      {useHomeV2 ? <HomeV2 /> : <HomeV1 />}
      <JsonLd
        data={combineSchemaGraphs(
          webPageSchema({
            path: "/",
            name: "MoneySystem, o sistema que coloca sua empresa em ordem",
            description:
              "ERP brasileiro para organizar financeiro, estoque, vendas, notas fiscais, serviços, clientes e equipe.",
          }),
          {
            "@context": "https://schema.org",
            "@type": ["SoftwareApplication", "WebApplication"],
            "@id": SOFTWARE_ID,
            name: "MoneySystem",
            url: absoluteUrl("/"),
            applicationCategory: "BusinessApplication",
            applicationSubCategory: "ERP e sistema de gestão empresarial",
            operatingSystem: "Web",
            inLanguage: "pt-BR",
            description:
              "ERP brasileiro e sistema online de gestão empresarial para organizar financeiro, estoque, vendas, notas fiscais, serviços, clientes e equipe.",
            provider: { "@id": ORGANIZATION_ID },
            screenshot: {
              "@type": "ImageObject",
              url: absoluteUrl("/images/dashboard-devices.png"),
              contentUrl: absoluteUrl("/images/dashboard-devices.png"),
              caption:
                "Dashboard do MoneySystem em um notebook e em um celular.",
            },
            featureList: [
              "Controle financeiro e DRE",
              "Controle de estoque",
              "Vendas e clientes",
              "Emissão de notas fiscais",
              "Ordens de serviço e agenda",
              "Gestão de equipe",
            ],
            offers: plans.flatMap(({ name, monthlyPrice }) => [
              {
                "@type": "Offer",
                name: `Plano ${name}`,
                description: "Assinatura mensal.",
                priceCurrency: "BRL",
                price: monthlyPrice,
                url: absoluteUrl("/#planos"),
              },
              {
                "@type": "Offer",
                name: `Plano ${name} anual`,
                description: "12 meses de acesso pelo preço de 10 mensalidades.",
                priceCurrency: "BRL",
                price: monthlyPrice * annualBillingMonths,
                url: absoluteUrl("/#planos"),
              },
            ]),
          },
          faqSchema("/", faqs),
        )}
      />
    </>
  );
}
