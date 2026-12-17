import type { Metadata } from "next";
import Link from "next/link";

import { ArrowIcon } from "@/components/ArrowIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppCta } from "@/components/WhatsAppCta";
import { webPageSchema } from "@/lib/schema";

const path = "/seguranca";
const title = "Segurança e dados no MoneySystem";
const description =
  "Como o MoneySystem trata segurança, retenção de dados e fornecedores, e o que a sua equipe pode fazer para proteger os acessos.";

export const metadata: Metadata = {
  title: "Segurança e dados",
  description,
  alternates: { canonical: path },
};

/*
 * Esta página repete o que já está publicado em /termos (seções 9, 10 e 11) e
 * as orientações do artigo de Ajuda sobre usuários e permissões.
 * TODO(time técnico): só acrescentar o que for comprovado — por exemplo,
 * política de backup, controle de acesso interno, onde os dados ficam
 * hospedados e certificações. Nada de selos ou números sem evidência
 * (PLANO-MELHORIA.md, seções 5.7 e 11).
 */
export default function SecurityPage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <header className="legal-hero">
          <div className="container legal-hero__inner">
            <Breadcrumbs
              items={[
                { label: "Início", href: "/" },
                { label: "Segurança e dados" },
              ]}
            />
            <p className="eyebrow eyebrow--icon">
              <Icon name="shield" size={16} />
              Segurança e privacidade
            </p>
            <h1>Seus dados, tratados com cuidado e transparência.</h1>
            <p>
              Um resumo do que já consta nos nossos Termos de Uso e Política de
              Privacidade, com orientações práticas para proteger os acessos
              da sua equipe.
            </p>
          </div>
        </header>

        <div className="container legal-layout">
          <nav className="legal-toc" aria-label="Nesta página">
            <a href="#medidas">Segurança e retenção</a>
            <a href="#fornecedores">Fornecedores</a>
            <a href="#sua-equipe">O que depende da sua equipe</a>
            <a href="#direitos">Seus direitos</a>
          </nav>

          <article className="legal-content security-content">
            <section id="medidas">
              <h2>
                <Icon name="lock" size={22} /> Segurança e retenção
              </h2>
              <p>
                Adotamos medidas técnicas e organizacionais proporcionais ao
                serviço para reduzir riscos de acesso, alteração, perda ou
                divulgação indevida. Nenhum sistema é completamente imune; por
                isso, usuários também devem proteger senhas, dispositivos e
                permissões.
              </p>
              <p>
                Os dados são mantidos pelo período necessário às finalidades
                informadas, à relação contratual, a obrigações legais, à defesa
                de direitos e à prevenção de fraude. Depois disso, podem ser
                eliminados ou anonimizados de forma segura.
              </p>
              <p>
                Os dados empresariais inseridos pelo cliente permanecem sob sua
                titularidade ou responsabilidade.
              </p>
            </section>

            <section id="fornecedores">
              <h2>
                <Icon name="server" size={22} /> Fornecedores
              </h2>
              <p>
                Podemos usar fornecedores de hospedagem, armazenamento,
                comunicação, planilhas, mensageria, emissão fiscal e
                integrações. Esses fornecedores recebem apenas os dados
                necessários às respectivas funções e ficam sujeitos a
                obrigações de proteção.
              </p>
              <p>
                Nas campanhas, nossa implementação não envia nome ou telefone
                em texto aberto pelo navegador. Quando esses dados são usados
                pelo servidor para correspondência de conversões, são
                normalizados e enviados apenas como hashes criptográficos.
                Alguns tratamentos podem envolver infraestrutura localizada
                fora do Brasil, com salvaguardas compatíveis com a legislação.
              </p>
            </section>

            <section id="sua-equipe">
              <h2>
                <Icon name="users" size={22} /> O que depende da sua equipe
              </h2>
              <ul>
                <li>
                  Um acesso por pessoa: nunca use o mesmo usuário para toda a
                  equipe.
                </li>
                <li>Libere somente os módulos necessários a cada função.</li>
                <li>Restrinja exclusões e alterações sensíveis.</li>
                <li>
                  Revise permissões ao mudar funções e desative imediatamente
                  acessos de quem saiu.
                </li>
                <li>
                  Use senhas exclusivas, proteja dispositivos e não compartilhe
                  credenciais por mensagens.
                </li>
              </ul>
              <p>
                <Link className="text-link" href="/ajuda/usuarios-permissoes-seguranca">
                  Ver o passo a passo de usuários e permissões <ArrowIcon />
                </Link>
              </p>
            </section>

            <section id="direitos">
              <h2>
                <Icon name="file" size={22} /> Seus direitos
              </h2>
              <p>
                Nos termos da Lei Geral de Proteção de Dados, o titular pode
                solicitar confirmação e acesso, correção, informação sobre
                compartilhamentos, portabilidade quando aplicável, revisão de
                decisões automatizadas e eliminação ou anonimização nas
                hipóteses previstas em lei.
              </p>
              <p>
                O texto completo, com bases legais e finalidades, está nos{" "}
                <Link className="text-link" href="/termos#privacidade">
                  Termos de Uso e Política de Privacidade
                </Link>
                .
              </p>
              <div className="security-contact">
                <p>
                  Percebeu atividade incomum ou quer exercer um direito sobre
                  seus dados? Fale com o atendimento oficial.
                </p>
                <WhatsAppCta
                  message="Olá! Tenho uma dúvida sobre segurança ou privacidade de dados no MoneySystem."
                  cta="seguranca"
                  className="button button--dark"
                >
                  Falar com o atendimento
                </WhatsAppCta>
              </div>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
      <JsonLd
        data={webPageSchema({
          path,
          name: title,
          description,
          breadcrumbs: [
            { name: "Início", path: "/" },
            { name: "Segurança e dados" },
          ],
        })}
      />
    </>
  );
}
