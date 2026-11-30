# Redesign Ordem

Trabalho local em `redesign/visual-ordem`, em 30/11/2026. A referência foi o commit `252746e` de `MoneySystem/MoneySystemSite`.

## Entrega por seção

| Seção | O que mudou |
|---|---|
| Header e rodapé | Navegação sólida em carvão, altura fixa, acesso ao sistema em texto, CTA verde e menu móvel de tela cheia. Rodapé de cinco colunas com 41 links, além dos links legais. |
| Hero | Grade assimétrica e Instrument Sans 560. O painel colorido é HTML e CSS, com módulos, gráfico semanal e atividade recente de exemplo. A moldura avança até a borda direita. |
| Problema | Quatro situações em linhas de largura total, organizadas pelo contexto. |
| Como funciona | Uma venda demonstrativa atravessa cinco registros. A rolagem atualiza a etapa e o progresso no desktop. No celular, com movimento reduzido ou com JavaScript desativado, a sequência forma uma lista de registros. Telas desktop com menos de 600 px de altura também usam a lista. |
| Produto | Acordeão de três estados com capturas reais da agenda, do DRE e do app no celular. Os botões aceitam setas, Home, End, Enter e Espaço. |
| Benefícios | DRE real, contas a vencer e resumo de indicadores em HTML e CSS. Estoque e NF-e aparecem em linhas de texto enquanto faltam os recortes. |
| Migração | Três etapas com divisórias e espaço para a pessoa de suporte. |
| Segmentos e LunarFilm | Uma linha por solução, com seta e link para a página. O caso usa o número 35 em dígitos tabulares e reserva espaço para a foto autorizada. |
| Conteúdo | Os três links receberam resumos do conteúdo existente. Os dois posts mostram uma estimativa de leitura a 220 palavras por minuto. O primeiro link abre o guia institucional de ERP. |
| Planos | Alturas alinhadas em cada linha, preços tabulares com espaço inseparável, Ouro com contorno escuro e selo “Inclui emissão fiscal”. Mony usa um selo neutro. A proposta customizada ocupa a largura da grade. |
| FAQ e fechamento | Perguntas nativas em linhas. Fechamento escuro em largura total com o CTA à esquerda e o exemplo de conversa do WhatsApp à direita. |
| Páginas internas | Grade, tipografia e linhas de leitura em ERP, recursos, soluções, blog, ajuda, empresa, contato, termos e seus templates. Os artigos do blog têm coluna de até 680 px, corpo de 18 px / 1,7 e índice lateral. O segmento automotivo usa o painel geral como referência temporária. |

## Medições

Next.js 16.2.12 em produção local. A transferência e as requisições são de origem própria, obtidas com Playwright e cache frio. O Next 16 não imprime “First Load JS” no build. A comparação usa os scripts da navegação inicial, em KB decimais.

| Indicador | Antes | Depois | Critério |
|---|---:|---:|---|
| Home, JS comprimido | 164,1 KB | 165,9 KB | +1,8 KB, abaixo de +10 KB |
| Home, JS descomprimido | 560,9 KB | 565,7 KB | +4,8 KB |
| Home, transferência desktop (1440 × 900) | 284,1 KB | 246,6 KB | ≤ 450 KB |
| Home, transferência mobile (390 × 844) | 252,2 KB | 246,6 KB | ≤ 450 KB |
| Home, requisições de origem própria | 18 | 18 | Desktop e mobile |
| Home, Lighthouse mobile Performance | 72 | 99 | ≥ 90 |
| Home, Lighthouse mobile Acessibilidade | 100 | 100 | ≥ 95 |
| Home, Lighthouse mobile SEO | 100 | 100 | 100 |
| Home, Lighthouse mobile CLS | 0,00 | 0,00 | < 0,05 |
| Home, Lighthouse mobile LCP | 0,91 s | 1,68 s | Medido com rastreamento ativo |
| Automotivo, Lighthouse mobile P / A / SEO | 100 / 100 / 100 | 100 / 100 / 100 | Segmento de referência |
| Automotivo, Lighthouse mobile CLS | 0,00 | 0,00 | < 0,05 |
| Home, altura desktop com movimento | 10.808 px | 13.640 px | Inclui a cena de 320 vh |
| Home, altura mobile | 15.472 px | 16.516 px | Inclui os cinco registros empilhados |

Lighthouse 13.6.0 com perfil mobile padrão. Com os terceiros bloqueados em outra rodada, a Performance da home foi de 80 para 100 e o LCP foi de 0,91 s para 1,05 s. Os valores são de laboratório local.

## Verificação

### Código, tipografia e visual

- `npm run check` passou em ESLint, TypeScript, 31 testes Vitest e build.
- Playwright passou em 1440 × 900, 1024 × 768, 390 × 844 e 360 × 740. Validou ausência de rolagem horizontal, foco visível, navegação do acordeão, FAQ, menu móvel com Esc e devolução de foco.
- Os cinco registros ficaram legíveis com movimento reduzido e sem JavaScript. A versão móvel revela os registros com IntersectionObserver. Os cinco estados desktop foram capturados durante a rolagem.
- O H1 usava Helvetica Neue/Arial pelo seletor antigo. O navegador verificou Instrument Sans em peso 560 após a mudança. O WOFF2 contém o eixo `wght` de 400 a 700, sem eixo `wdth`.
- Há 184 capturas comparáveis em cada pasta, com 92 rotas em 1440 × 900 e 390 × 844. A coleta inclui as rotas do sitemap e `/ad`. Usei movimento reduzido nos pares de página inteira e registrei a cena desktop ativa em cinco imagens extras. Os PNGs ficam no checkout local, fora dos commits pelo volume.

### Conteúdo e SEO

- A comparação das 92 rotas encontrou correspondência em title, description, canonical, conteúdo e ordem de H1/H2 e JSON-LD. O sitemap e o robots ficaram com os arquivos originais.
- Os CTAs de campanha e seus destinos foram comparados. As imagens substituídas receberam alt que descreve a captura efetivamente exibida. O painel ilustrativo e os dois recortes de benefício agora são texto e HTML.
- As sugestões de redação seguem em [COPY-SUGESTOES.md](COPY-SUGESTOES.md), com as opções para o problema, o produto, os benefícios, a migração e o fechamento. A copy de campanha exibida continua com os textos da referência.

### Rastreamento

- O Playwright confirmou a carga solicitada dos dois SDKs, `PageView` e `Contact` no Meta, e `page_viewed` no SDK OpenAI Ads. O clique abriu o número e a mensagem originais em uma janela com destino interceptado. A confirmação de Contact vai até a chamada local ao Pixel.
- Nas rodadas com terceiros ativos, o Lighthouse registrou resposta 200 do Meta para PageView e 202 do endpoint de eventos do OpenAI Ads.
- Os destinos `/#planos` e `https://app.moneysystem.com.br/` passaram na conferência de links.

## Pendências de material

Em [ASSETS-NEEDED.md](ASSETS-NEEDED.md) estão as dimensões e o conteúdo de cada arquivo. A foto e o primeiro nome da pessoa de suporte, a foto autorizada da LunarFilm e as capturas específicas de cada segmento precisam do dono. As capturas de alerta de estoque baixo e emissão de NF-e continuam pendentes para os benefícios. O dashboard, as contas e os indicadores da home ficam em HTML e CSS, conforme o ajuste solicitado.

## Arquivos alterados

- **Documentação** `REDESIGN-PLAN.md`, `REDESIGN-REPORT.md`, `ASSETS-NEEDED.md`, `COPY-SUGESTOES.md`.
- **Assets** `public/images/ordem/agenda.webp`, `dre.webp`, `mobile.webp`, `painel.webp`.
- **Páginas** `src/app/page.tsx`, `layout.tsx`, `ajuda/page.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `empresa/page.tsx`, `recursos/page.tsx`, `solucoes/page.tsx`, `solucoes/[slug]/page.tsx`, `solucoes/automotivo/page.tsx`.
- **Estilos** `src/app/globals.css`, `shell.css`, `home.css`, `editorial.css`, `src/components/dashboard-preview.css`, `sale-story.css`.
- **Componentes** `src/components/ArticleBody.tsx`, `DashboardPreview.tsx`, `MobileMenu.tsx`, `ProductAccordion.tsx`, `ProductScreen.tsx`, `SaleStory.tsx`, `SaleStoryMotion.tsx`, `SiteFooter.tsx`, `SiteHeader.tsx`.
