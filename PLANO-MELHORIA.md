# MoneySystem — Plano "Ordem Viva" (v2, revisado)

Plano para deixar o moneysystem.com.br muito melhor **em cima do código que já existe**
(Next.js 16.2 App Router, React 19.2, CSS puro, branch `redesign/visual-ordem`, que é o que está no ar).
Nada é reescrito do zero, e cada item diz quais arquivos mexer.

**Fontes:**
- o código do repositório;
- o site ao vivo, em desktop 1440 e celular 375;
- os 20 sites da lista "20 design websites I wish I'd found sooner";
- os 14 repositórios do post do X (@Ethanm876, "GOATED open-source animation repos for AI agents");
- três revisões independentes (conversão, técnica, criativa), em [docs/revisoes/](docs/revisoes/).

A seção 13 diz o que cada revisão mudou.

> **Sobre o post do X:** os 14 links `t.co` apontam para URLs truncadas (`github.com/remotion-dev/s`…),
> e por isso não abrem. Os repositórios reais são:
> - remotion-dev/skills e remotion-dev/remotion
> - motion-canvas/motion-canvas
> - motiondivision/motion
> - franciscop/ola
> - juliangarnier/anime
> - ManimCommunity/manim
> - jeremyckahn/shifty
> - jonobr1/two.js
> - airbnb/lottie-web
> - CreateJS/TweenJS
> - lume/lume
> - mattdesl/gifenc
> - konvajs/konva
> - blender/blender
>
> O vídeo do post (7 s) mostra um hero escuro, "The New Liquid Intelligence", com uma faixa de 9 painéis
> verticais de gradiente líquido e cromado animado embaixo do título.
>
> **Sobre a lista dos 20 sites:** a origem dela, thecreativesystem.io, hoje redireciona para outro produto.

---

## 0. Resumo

1. **O site atual é correto, rápido e limpo, mas não tem cara.** Parece um template editorial bem feito: faltam marca, produto em movimento e prova.
2. **Duas trilhas em paralelo:**
   - **Conversão**, que vem primeiro: medição do funil, `/ad` v2, prova real e oferta clara.
   - **Marca**: a identidade "Ordem Viva", que deixa o site memorável.
   A conversão define a ordem; a marca não espera, mas entra atrás de uma flag e com medição de antes e depois.
3. **Conceito:** a bagunça do dono, cheia de valores em R$, **encaixa e soma** dentro do MoneySystem. O traço vertical do "$" da logo vira o **fio** que costura a página. O hero e o fechamento são escuros; o miolo é claro e legível.
4. **Alavancas de conversão que não existem hoje:**
   - lead salvo já no primeiro passo do formulário;
   - botão direto de WhatsApp com a origem da mensagem;
   - landings por segmento para anúncio;
   - prova social real;
   - Mony (IA no WhatsApp) com seção própria;
   - produto real visível num bento com hotspots.
5. **Vídeos de produto são feitos fora do site** (Shotreel, Motion Canvas e, se a licença couber, Remotion). O site só recebe arquivos leves. **Zero WebGL e zero biblioteca de animação por padrão.**
6. **Orçamento técnico inegociável:**
   - Lighthouse mobile ≥ 95;
   - LCP ≤ 1,8 s (hoje 1,69 s, então sobra pouco);
   - CLS < 0,05;
   - no máximo **+15 KB de JS** comprimido na home;
   - tudo funcionando sem JS e com movimento reduzido.
7. **Métrica principal:** reuniões agendadas por real investido, não cliques.

---

## 1. Diagnóstico

### O que manter
- **Performance e base técnica:** Lighthouse mobile 99/100/100, CLS 0, HTML pré-renderizado, CSP rígida e só React como dependência de runtime.
- **Conteúdo para SEO e GEO:** 12 páginas de segmento (11 em `solutions.ts`, mais o hub automotivo), 8 recursos, 16 posts e 51 artigos de ajuda, além de `llms.txt`, JSON-LD e RSS. É o maior ativo do site.
- **Fluxo de lead:** `/ad` → `POST /api/leads` → Apps Script → WhatsApp, com deduplicação por `submissionId` e CAPI.
- **Voz:** "Sua empresa não precisa morar na sua cabeça." fica. A regra de não inventar métricas nem depoimentos também.
- **Componentes:** `SaleStory`/`SaleStoryMotion`, `DashboardPreview`, `ProductAccordion`, `SegmentPreview`, `WhatsAppCta` e `HelpSearch`.

### O que está fraco
| Problema | Evidência | Efeito |
|---|---|---|
| Sem identidade própria | Fundo `#fafbf8`, Instrument Sans em tudo e verde só no botão. O hero tem um mock de painel pequeno e cinza. | Não se diferencia nem fica na memória. |
| Produto quase não aparece | 3 recortes reais e mocks em HTML. Nenhum vídeo nem interação. | O dono não "sente" o sistema antes de chamar. |
| Prova social fraca | Só o caso LunarFilm, em texto. Nenhum rosto, cliente ou depoimento. | Em ERP, confiança é o freio nº 1. |
| Mony escondida | Aparece só como selo nos planos Diamante e Distribuidoras. | O diferencial mais atual não é vendido. |
| Home longa e plana | ~13.700 px, 11 seções com o mesmo ritmo. | Cansa, e nada se destaca (Von Restorff). |
| Texto pequeno e claro | Secundário em `#6b736b`, 14–15 px. | Leitura ruim para o público de 35–60 anos no celular. |
| Planos com carga alta | Mensal e anual impressos juntos em 4 cards. | Lei de Hick. |
| Mensagens conflitantes na `/ad` | "Atendimento sem robôs" ao lado da venda de IA. O bloco "35 anos de mercado" é da LunarFilm, mas parece ser da MoneySystem. "Resposta em até 5 min" é prometido sem medição. | Risco de propaganda enganosa (CDC art. 37) e anti-prova fora do horário. |
| Funil cego | Mede-se clique e envio, mas não conversa, reunião ou venda por origem. | Não dá para saber o que funciona. |
| Detalhes técnicos | Logo do header sem `preload` (só a `/ad` passa), `/ad` com preload de um PNG de 465 KB (962×698, borrado) e `globals.css` com 3.997 linhas. | Logo pisca, LCP da landing paga é pior e cada mudança visual é lenta. |

---

## 2. Objetivo e como medir

### 2.1 Funil completo (F0)
Visita → clique em CTA (`data-cta`) → formulário enviado → conversa iniciada → **reunião agendada** → venda.

- Toda mensagem de WhatsApp leva uma referência curta de origem (`Ref: home-hero`, `Ref: ad-oficinas-form`…). O comercial registra a referência na planilha.
- O Apps Script ganha a coluna `origem`, **depois das 8 primeiras**, cujo contrato fica preservado.
- **Tempo de primeira resposta medido por 2 semanas.** Só se promete o que o P75 sustenta, sempre com o horário de atendimento ao lado.

### 2.2 Metas
| Métrica | Base | Meta | Fonte |
|---|---|---|---|
| **Reuniões agendadas / R$ investido em mídia** | medir na F0 | +30% | planilha + Ads Manager |
| Envios do formulário `/ad` / visitas | medir na F0 | +25% | `lead_created` (Pixel + CAPI) |
| Cliques em CTA / visitas (home) | medir na F0 | +20% | `data-cta` |
| Lighthouse mobile (`/`, `/ad`, `/solucoes/automotivo`) | 99 / 100 / 100 | ≥ 95 / 100 / 100 | Lighthouse CI |
| LCP mobile | 1,69 s | ≤ 1,8 s | Lighthouse + CrUX |
| JS comprimido da home | 165,9 KB | ≤ 181 KB | script de soma dos chunks |

### 2.3 Testes realistas
Com tráfego de pequena empresa (estimativa: ~1.500 visitas/mês na `/ad`, ~8% de conversão), detectar +25%
exige cerca de 3.000 visitas por braço, ou uns 4 meses. Por isso:

- **Não testar microcopy.**
- Testar só **mudanças grandes**, uma por vez, com a reunião agendada como métrica, ou comparar antes e depois com a mesma campanha e o mesmo orçamento, 2 semanas cada.
- **Fila de testes:**
  1. formulário com envio no passo 1 × atual;
  2. botão direto de WhatsApp × só formulário;
  3. hero claro × escuro na `/ad`;
  4. vídeo × imagem.

---

## 3. Direção criativa: "Ordem Viva"

### 3.1 Conceito
A empresa do cliente hoje é **caos com dinheiro dentro**: "R$ 1.240 fiado do João" no caderno, "boleto R$ 3.870 vence sexta" no post-it, "tem esse item?" no WhatsApp. No MoneySystem, cada pedaço **encaixa e soma**. O site encena isso uma vez, no hero, e repete a assinatura em três pontos.

- **O fio:** o traço vertical do "$" da logo, a haste fina que atravessa o M, vira o elemento de marca.
  1. Ele desce no hero e "assina" o painel.
  2. Vira a régua da seção "Você registra uma vez".
  3. Vira a barra de progresso de leitura no header.
  4. Termina como o traço do botão final.
  É próprio da marca e nenhum concorrente pode copiar.
- **O total:** o clímax do hero é **um número**, a soma dos fragmentos, e não o voo deles.
- **Recibo:** os cartões de plano têm borda picotada (máscara radial), um motivo coerente com dinheiro.
- **Escuro nas pontas, claro no meio:** hero e fechamento em carbono (do vídeo do post, com a faixa líquida em verde em vez de cromo) e miolo em papel.
- **Três picos e o resto quieto:** hero (a soma), "Você registra uma vez" (o fio) e fechamento (faixa líquida).

### 3.2 Paleta
A paleta é validada no Huemint, conferida no Color Hunt e exportada no formato do tweakcn.

| Token | Valor | Uso |
|---|---|---|
| `--carbono` | `#0B0F0C` | hero, fechamento, header |
| `--carbono-2` | `#141A15` | cartões sobre escuro, faixa da Mony |
| `--carbono-3` | `#222A23` | bordas e divisórias no escuro |
| `--papel` | `#F6F5F0` | fundo do miolo |
| `--papel-2` | `#ECEAE0` | faixas alternadas e cartões sobre papel |
| `--tinta` | `#121512` | texto principal |
| `--tinta-2` | `#3F473F` | texto secundário |
| `--tinta-3` | `#5B635B` | só legendas de 15 px ou mais |
| `--verde` | `#5AB334` | marca e fundo de botão (a cor da logo) |
| `--verde-vivo` | `#A8EC5E` | o fio, números e destaques sobre escuro |
| `--verde-tinta` | `#28721D` | links e texto verde sobre papel (AA) |
| `--ambar` | `#F2B23A` | **só** "a vencer" dentro das telas do produto |
| `--vermelho` | `#C8372D` | **só** "atrasado/erro" dentro das telas do produto |

**Regras:**
- **Texto sobre verde é sempre `--carbono`**, como o botão atual já faz. Branco sobre `#5AB334` dá cerca de 2,9:1 e reprova AA.
- Âmbar e vermelho nunca saem de dentro das telas.
- Todo par texto/fundo é conferido em AA, inclusive o foco nas seções escuras.
- Acento por segmento: `--acc: oklch(0.80 0.16 <matiz>)`, com L e C fixos e só o matiz variando, ±50° em torno do verde.
  - Aparece em três lugares: ponto do eyebrow, ícone duotone e forma de fundo.
  - Botões continuam no verde da marca.

### 3.3 Tipografia
- **Display:** **Apfel Grotezk**, da Collletttivo.
  - Licença SIL OFL 1.1, grátis e com self-host liberado. Os glifos ã, õ, ç, é, ê, â e ô foram conferidos nos arquivos-fonte.
  - É redonda e humana, entre o sério e o simpático.
  - Plano B: **Ronzino** (grotesca neutra). É a única fonte da Collletttivo com algarismos tabulares (`tnum`, conferido no arquivo), então poderia cuidar dos títulos e também dos valores em R$. Plano C, mais editorial: Sprat.
- **Carregamento:**
  - `next/font/local` com `adjustFontFallback`, para o H1 não mudar de tamanho na troca de fonte;
  - variável própria `--font-heading`, sem substituir `--font-display`;
  - **um único peso no preload**.
- **Texto e interface:** Instrument Sans, que continua via `next/font/google`.
- **Escala:**
  - **H1:** Apfel 500, `clamp(2.5rem, 1.2rem + 6vw, 6rem)`, line-height 0.98, tracking -0.035em, nunca abaixo de 40 px no celular.
  - **H2:** Apfel 500, `clamp(2rem, 1.2rem + 3.4vw, 3.75rem)`, tracking -0.028em.
  - **Eyebrow:** Instrument Sans 600, 13 px, caixa-alta, +0.12em, com um traço do fio antes.
  - **Corpo:** 18/1,6 no desktop; texto secundário ≥ 15 px no celular.
  - **Números:** a Collletttivo não tem algarismos tabulares, então **todo valor em R$ fica em Instrument Sans 600 com `tabular-nums`**.

### 3.4 Iconografia
- **Interface** (setas, menu, check, busca): **Lucide** (ISC) ou **Tabler** (MIT), vindos do **Icônes**.
  - Exportados com a "Bag" para um sprite `public/icons.svg` e usados com `<use href="/icons.svg#nome">`.
  - Zero JS e compatível com a CSP.
- **Módulos e segmentos:** **Neat Icons duotone** (201 ícones grátis, uso comercial sem atribuição) em `--verde`/`--verde-vivo` ou no acento do segmento. É o que dá cara própria aos cards. Copiar os SVGs; não instalar o pacote.
- **SVG Repo:** só para pictogramas que faltarem (pneu, aliança, impressora, caminhão).
  - Conferir a licença de cada ícone; **CC BY-NC é proibido**.
  - Registrar a licença em comentário no SVG.
- Evitar Solar e Streamline, que são CC BY e exigem atribuição.

### 3.5 Imagens
- **Produto real primeiro.** Novos recortes em 2× são exportados em AVIF/WebP no Squoosh para ajuste fino, ou num script com `sharp`, porque a CLI do Squoosh foi descontinuada.
- **Moldura de dispositivo em CSS**, com peso quase zero, no site e nas capturas para anúncio.
  A DjectStudio **não vende mockups de dispositivo** (conferido). Para OG e redes, o caminho é o Blender, com um modelo
  CC0 de notebook/celular e o screenshot como textura emissiva. Os kits grátis da DjectStudio de fintech e PDV
  (Fintech Free UI Kit, POS Dashboard) servem só como referência visual, porque o código deles é Tailwind/Framer.
- **Blobmaker:** forma de "tapete" atrás da tela de cada segmento e máscara da foto da equipe, com seed fixa e SVG inline.
- **Storyset: dispensável.** O estilo Freepik destoa e exige crédito. A 404 e o estado vazio da Ajuda usam ícones Neat e fragmentos do hero. Só entra se faltar ilustração para e-mail, com a atribuição.

### 3.6 Movimento
- **Tokens do Easings.net:**
  ```css
  :root {
    --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
    --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
    --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
    /* elastic e bounce existem como linear() prontos em ~/Documents/biblioteca-design/secao-design-system.md */
    --dur-1: 160ms; --dur-2: 280ms; --dur-3: 520ms; --dur-4: 900ms;
  }
  ```
- **Animista com moderação:** `pulsate` só no selo do plano em destaque e `tracking-in` curto nos H2.
  - Nada de blur ou `text-focus-in`, que cansam o leitor de 50 anos.
- **Só `transform` e `opacity` são animados.** Gradiente, `filter` e `@property` de cor não são animados, porque repintam a cada frame no celular.
- **CSS primeiro:**
  - animações ligadas à rolagem (`animation-timeline`) **só dentro de `@supports`**, com o estado final como padrão, porque o Firefox ainda tem suporte parcial;
  - depois `@starting-style`;
  - depois WAAPI nativa.
- **Nenhum efeito depende de mouse:** a maior parte do tráfego é celular.
- Movimento reduzido ou sem JS sempre mostra o estado final, que precisa ficar bonito parado.

---

## 4. Os recursos: onde cada um entra (34 da lista + 6 das abas)

### 4.1 Os 20 sites
| # | Recurso | Veredito | Uso concreto |
|---|---|---|---|
| 1 | Lapa Ninja | **Referência** | Estudar as landings da seção 4.3 e as galerias de seção (pricing 452, FAQ 428, stats 407, how-it-works 544). O Lapa Pro (US$ 9/mês) tem MCP para o Claude pesquisar; vale um mês durante as fases 1–4. |
| 2 | Design Bookmark | **Referência** | Índice para achar a ferramenta que faltar. Valor baixo para o site em si. |
| 3 | Shotreel | **Usar (fora do site)** | Loops WebM/MP4 das telas para os cards do bento, a `/ad` e anúncios 9:16. Uso comercial exige o Pro (US$ 149 vitalício). |
| 4 | SlidShift | **Usar (vendas)** | Deck da reunião sem custo, **um por segmento**, com o mesmo fio e carimbo do site. Ler os termos de uso antes. |
| 5 | DjectStudio | **Referência** | Não tem mockups de dispositivo. Fintech Free UI Kit, Invoice Template e POS Dashboard servem de referência visual para os mocks do produto. |
| 6 | Color Hunt | **Usar** | Conferir a paleta e o sistema de acentos por segmento. |
| 7 | Huemint | **Usar** | Gerar e pré-visualizar a paleta num layout de site com as cores da marca travadas. Só a ferramenta web, porque a API é não comercial. |
| 8 | tweakcn | **Usar (sem shadcn)** | Editor visual dos tokens (grátis; o Pro de US$ 8/mês só aumenta os temas por IA). Exportar `:root` e `.dark` em oklch e mapear como aliases. Também serve de painel para discutir cores com o time. |
| 9 | SVG Repo | **Usar com cuidado** | Pictogramas que faltarem, com a licença conferida por ícone. |
| 10 | Icônes | **Usar** | Sprite `public/icons.svg` com Lucide ou Tabler. |
| 11 | Neat Icons | **Usar** | Ícones duotone dos módulos e segmentos. |
| 12 | Storyset | **Dispensável** | Só se faltar ilustração para e-mail, com atribuição. |
| 13 | Blobmaker | **Usar pouco** | Tapete por segmento e máscara de foto da equipe. |
| 14 | Animista | **Usar pouco** | `pulsate` no selo e `tracking-in` curto, copiados para `motion.css`. |
| 15 | Easings | **Usar** | Tokens `--ease-*`. |
| 16 | AffectUI | **Técnica, não pacote** | Copiar a técnica do Number Ticker (colunas de dígitos com `translateY`) para o total do hero e os indicadores. Padrões de UI de IA servem de referência para a faixa da Mony. Não instalar: injeta `<style>`. |
| 17 | Laws of UX | **Usar** | 29 leis. Critério de aceite de cada seção (9.2). O conteúdo é CC BY-NC-ND: citar, não copiar no site. |
| 18 | Checklist Design | **Usar** | Auditoria de landing, planos, header, rodapé, FAQ, blog, segurança e comparação (9.1). |
| 19 | Squoosh | **Usar** | Ajuste fino de AVIF/WebP das imagens LCP e dos pôsteres; refazer o PNG de 465 KB. |
| 20 | Collletttivo | **Usar** | Apfel Grotezk no display. |

### 4.2 Os 14 repositórios do post
| # | Repo | Veredito | Uso concreto |
|---|---|---|---|
| 1 | remotion-dev/skills + remotion | **Usar se a licença couber** | Grátis até 3 pessoas; acima disso, US$ 25/mês por pessoa que mexe no projeto (na v5, freelancers contam). As skills ensinam o Claude Code a escrever composições. Uso: demo da `/ad`, clipes, `renderStill` para OG, anúncios 9:16. **Nunca embutir o `@remotion/player`.** |
| 2 | motion-canvas | **Usar (padrão se o Remotion não couber)** | MIT, sem limite de equipe. Explicativos e a faixa líquida renderizada offline com shader GLSL. Desenvolvimento lento (última versão em dez/2024). |
| 3 | motion | **Só se precisar, mas use o `spring()`** | `motion/mini` (3,7 KB) + `inView` se algo não couber em CSS. Achado novo: `spring()` gera uma string `linear()` de CSS **em build**, com 0 KB no navegador, ideal para o overshoot do hero. Tem MCP grátis (`mcp.motion.dev`). `AnimateNumber` é pago. |
| 4 | ola | **Opcional** | Contador (~0,7 KB). Preferência por ~15 linhas próprias com `requestAnimationFrame` + `Intl.NumberFormat`. |
| 5 | anime.js | **Alternativa ao motion** | v5.1: `createDrawable` (~1 KB) + `waapi` (5,5 KB) se o fio precisar de coreografia SVG. Nunca junto com motion. |
| 6 | Manim | **Usar (conteúdo)** | Explicativos de blog e YouTube (margem, ponto de equilíbrio, fluxo de caixa) e uma vinheta de 3 s da marca (a haste desenhando o "$") para vídeos e Reels. |
| 7 | shifty | **Não usar** | Redundante com WAAPI. |
| 8 | two.js | **Não usar no runtime** | Só arte estática de campanha. |
| 9 | lottie-web | **Não usar** | O build completo exige `'unsafe-eval'` e o dotLottie, `'wasm-unsafe-eval'`: os dois quebram a CSP. |
| 10 | TweenJS | **Não usar** | Abandonado desde 2017; o sucessor é `@tweenjs/tween.js` (3,7 KB), que também não é necessário aqui. |
| 11 | lume | **Não usar** | Alpha e puxa Three.js (~186 KB). |
| 12 | gifenc | **Usar (pipeline)** | GIFs de ~400 KB do hero (a soma) e da Mony para o comercial mandar no WhatsApp, em e-mail e no Google Business Profile. |
| 13 | Konva | **Não usar** | ~39 KB no mínimo, com canvas ruim para acessibilidade. `react-konva` exige React ≥ 19.3 e o projeto está na 19.2.8. HTML resolve. |
| 14 | Blender | **Usar (arte)** | O "M" da logo em 3D como still para OG, avatar e WhatsApp. O loop líquido do fechamento só se a versão CSS não convencer. |

### 4.3 Referências para estudar
| Site | Por que olhar |
|---|---|
| [Square](https://squareup.com/us/en) | PDV, pagamentos e financeiro para pequeno negócio: o paralelo mais direto. |
| [Acctual](https://www.acctual.com) | Contas a pagar e receber: como mostrar o fluxo do dinheiro. |
| [Billow](https://www.billow.so) | Narrativa "tudo num lugar só", a mesma de um ERP. |
| [Gusto](https://gusto.com) | Tom humano em produto financeiro sério. |
| [Stripe](https://stripe.com) e [Plaid](https://plaid.com) | Diagramas de fluxo de dinheiro, gradientes e tipografia. |
| [Column](https://column.com) | Estética editorial sóbria para banco. |

### 4.4 Restrições descobertas
- **Remotion:** custo por pessoa acima de 3 pessoas. **Decidir antes da fase de vídeo.**
- **Lottie:** quebra a CSP.
- **Huemint:** a API é não comercial.
- **Storyset:** exige atribuição.
- **SVG Repo:** licença por ícone.
- **Shotreel:** o plano grátis é não comercial e tem marca d'água.
- **DjectStudio:** não redistribuir os arquivos; não há mockups de dispositivo.
- **Remotion Player:** dentro de um produto comercial ele cai no plano pago "Automators". Publicar só o vídeo pronto não exige licença.
- **Neat Icons:** a animação de hover é paga e roda em JS. Usar os SVG estáticos.
- **Jeremy Kahn:** stylie e mantra são CC BY-NC-SA (não comercial).
- **SlidShift:** uso comercial dos slides liberado, sem crédito; só não pode revender como template.

### 4.5 Novidades das abas abertas (conferidas em 16/12/2026)
| Recurso | Uso no MoneySystem |
|---|---|
| [premotio](https://premotio.com/) | Alternativa ao Shotreel para loops de vitrine a partir das telas. Licença comercial que **continua valendo depois de cancelar**, exporta WebM e tem MCP (Pro US$ 15/mês). Vale testar os dois com a mesma tela antes de assinar. |
| [Inspicado](https://inspicado.com/) | Biblioteca grátis de ~465 mil telas e ~118 mil fluxos de produto, com MCP. Referência para o bento e os hotspots. Estava fora do ar por excesso de bots. |
| [Vibrant Design](https://vibrant.design/) | Galeria filtrável por seção, complementar ao Lapa Ninja. A parte paga gera DESIGN.md de sites, útil para documentar o padrão visual novo. |
| [Sceneries](https://www.sceneries.ai/) | Prompts curados de imagem por IA para capas de blog. Só publicar a imagem que **nós** gerarmos; o arquivo deles exige licença stock. |
| [DotForge](https://dotforge.vercel.app/) | Gerador de animação dither. Não usar: sem licença declarada e fora do tom. |
| [Design Bookmark](https://designbookmark.com/) | 64 skills para agentes de código, para avaliar no Claude Code. Os componentes animados não declaram licença; não copiar. |
| Remotion | `canvas-capture` grava uma página real em MP4/WebM, ou seja, dá para gravar o próprio site como vídeo. Também há um MCP oficial e um MCP de licença. |

A ficha completa de cada recurso está na biblioteca `~/Documents/biblioteca-design/` (seção 12).
Outras restrições: a CLI do Squoosh foi descontinuada (usar `sharp`) e o AffectUI injeta `<style>`.

---

## 5. Página por página

### 5.1 Landing de anúncio `/ad` → `/ad` v2 e `/ad/[segmento]`
Arquivos: `src/app/ad/page.tsx`, `AdLeadForm.tsx`, `src/app/api/leads`, `integrations/google-apps-script/Code.gs`.

- **Lead salvo no passo 1.**
  - **Passo 1:** nome + WhatsApp + consentimento LGPD claro. O envio já grava a linha e devolve o `submissionId`.
  - **Passo 2**, opcional ("ajude a preparar sua demonstração"): filiais e nota fiscal, que atualizam a mesma linha pelo `submissionId`.
  - As 8 primeiras colunas da planilha ficam iguais. O Apps Script ganha a operação de atualização, e o evento `lead_created` continua disparando uma vez só.
- **Duas portas:** o formulário e um botão "Chamar no WhatsApp agora", com mensagem pré-preenchida e `Ref`.
- **Copy corrigida:**
  - "Quem atende é gente. A Mony é um recurso do seu sistema, não o suporte."
  - "LunarFilm: 35 anos de empresa, migrou para o MoneySystem."
  - Horário de atendimento visível.
  - Tempo de resposta só com o número medido.
- **H1, opções para teste:**
  - A: "Sua oficina com orçamento, peças e caixa num só lugar."
  - B: "Saiba, ao fim do dia, quanto sua oficina vendeu, o que falta pagar e o que falta receber."
- **Subtítulo:** "Em 20 minutos, mostramos no seu caso como emitir OS e nota, controlar o estoque de peças e ver o caixa no celular. Sem compromisso."
- **Botão do formulário:** "Receber a demonstração no WhatsApp". Microtexto: "A primeira mensagem vem de uma pessoa da equipe. Atendemos [dias], [horário]."
- **Prova mínima:** 3 depoimentos de oficina em vídeo vertical de celular (20 s, sem edição) e 1 print de WhatsApp autorizado.
- **Imagem:** sai o PNG de 465 KB e entra um recorte AVIF leve como LCP. O vídeo, quando existir, entra depois, nunca como LCP.
- **CTA fixo no celular** que rola até o formulário. A página reserva espaço embaixo para não gerar CLS.
- **`/ad/[segmento]`:** gerada a partir de `solutions.ts`, com H1, benefícios, prova e mensagem de WhatsApp próprios, alinhados a cada grupo de anúncio. Começar pelos 2–3 segmentos com mais verba. Todas `noindex`, como a `/ad`.
- **Fora do site:** retargeting de quem visitou e não enviou (com depoimento) e lookalike de leads que viraram cliente (CAPI com venda offline). Três mensagens de follow-up no WhatsApp (1 h, 1 dia, 3 dias) e lembrete de reunião contra no-show.

### 5.2 Home (`src/app/page.tsx`, `home.css`)
São 9 blocos com 3 picos, no lugar de 11 blocos planos.

1. **Hero "caos → ordem" (escuro, pico 1)**
   - O H1 e o CTA saem prontos do servidor e **não são animados**: o H1 é o LCP.
   - Fragmentos com valores em R$ voam e encaixam no `DashboardPreview`, e o total soma. Ver o roteiro na seção 6.
   - **Feito em CSS:** o HTML do servidor já é o estado final, e cada fragmento parte de `--dx --dy --r` com `animation-fill-mode: backwards`. Só o contador usa ~15 linhas de JS.
   - Os valores são marcados como exemplo ("Exemplo com dados fictícios").
   - Aurora verde **estática** (gradiente parado), que entra só com `opacity` e `transform`.
   - Logo abaixo, a **faixa de prova** em papel: logos de clientes autorizados ou, enquanto não houver, os segmentos atendidos.
2. **Problema + "quanto tempo vai embora"** (*split sticky*)
   - À esquerda, as 4 dores rolam.
   - À direita, fica fixa **uma pergunta só**: "Quantas horas por semana vão em procurar informação e refazer conta?". A resposta sai **em horas por mês**, nunca em "R$ perdidos", sem valor padrão pré-preenchido e sem comparar com o preço.
   - O CTA leva a resposta na mensagem do WhatsApp.
3. **"Você registra uma vez"** (`SaleStory`, pico 2)
   - O fio vira a régua das 5 etapas.
   - `SaleStoryMotion` **continua**, porque o CSS depende do `data-step`/`data-phase` dele. Só o desenho do fio ganha `animation-timeline` dentro de `@supports`.
   - No celular, cartões com scroll-snap horizontal.
4. **Produto real em bento** (funde `ProductAccordion` com os benefícios)
   - Grade 2×3 com um card grande (Painel) e cinco menores: Financeiro/DRE, Estoque, Nota fiscal, Agenda/OS, App. Cada um tem ícone Neat duotone.
   - Tocar num card abre a tela com 2–3 hotspots, sem JS: `<details name="tour">` ou rádios com `:has()`.
   - Os loops de vídeo (Shotreel/Motion Canvas) entram por card na fase de vídeo, com pôster, `preload="none"` e botão de pausa.
   - O bento **não repete** as telas da `SaleStory`: o fio mostra o fluxo e o bento mostra a tela.
5. **Mony** (faixa curta em `--carbono-2`)
   - Uma conversa de WhatsApp ("Mony, quanto vendi hoje?"), com digitação em CSS.
   - Selo "Nos planos Diamante e Distribuidoras".
   - Só com conversas reais e aprovadas. Vira seção completa se as reuniões mostrarem interesse.
6. **Segmentos:** faixa horizontal com scroll-snap e os 12 cartões, cada um com o acento, o ícone e a micro-história de uma linha do segmento.
7. **Prova, migração e "quem te atende"** (um bloco só)
   - Citação grande (28–32 px) com foto, nome, empresa e cidade.
   - LunarFilm ampliada.
   - Linha do tempo da migração em 3 passos.
   - Fotos reais da equipe com máscara Blobmaker.
   - **"Atendimento agora: aberto/fechado"**, calculado pelo horário comercial, com ponto pulsante.
8. **Planos + FAQ** (onde o olho descansa)
   - **Alternância Mensal/Anual** com um preço por vez. O padrão é anual, mostrando "2 meses grátis". Feita só com rádios e `:has()`.
   - Cartões **recibo** com borda picotada; Ouro em destaque.
   - Duas linhas de orientação no lugar de um quiz: "Precisa emitir nota? Ouro. Quer a Mony? Diamante. É distribuidora? Distribuidoras."
   - Política de cancelamento visível (texto validado pelo jurídico).
   - Tabela comparativa completa em `<details>`.
   - JSON-LD `Offer` idêntico.
   - **FAQ com as objeções:** preço, fidelidade/cancelamento, tempo de implantação, segurança dos dados e "funciona com meu contador?".
9. **Fechamento (escuro, pico 3)**
   - Faixa líquida verde (seção 7.5), o fio chegando ao botão e a conversa de WhatsApp.
   - Nenhum efeito antes dele competindo.

O bloco "Conhecimento" (3 guias) vira uma linha compacta antes do rodapé e mantém os links internos.

### 5.3 Soluções por segmento (`solucoes/[slug]`, `solucoes/automotivo`, `content/solutions.ts`)
Personalidade barata, toda vinda de dados em `solutions.ts` e sem componentes novos:

- matiz do acento;
- ícone duotone;
- **objeto-assinatura** (pneu, aliança, orçamento gráfico, película), que vira um fragmento no hero do segmento (o mesmo `HeroChaos` com outros dados);
- micro-história de uma linha ("Terça, 14h: o cliente pergunta se a peça chegou.");
- `SaleStory` com as etapas do segmento (por exemplo, oficina: orçamento → OS → peças → NFS-e → recebimento);
- FAQ, mensagem de WhatsApp e depoimento do segmento;
- View Transition entre segmentos, com o acento mudando em 300 ms, quando o navegador suportar.

### 5.4 Recursos (`recursos/[slug]`)
Tela real com hotspots (o mesmo padrão do bento), "como funciona em 3 passos", um depoimento ligado ao recurso e artigos de ajuda relacionados.

### 5.5 Blog (`blog/[slug]`)
- **Capas por post:** imagem OG por rota. Hoje só existe a da raiz, então é trabalho novo.
- **Progresso de leitura:** a haste do fio no header.
- **CTA no texto:** CTA contextual por tema no meio e no fim do artigo, com `Ref`. O mesmo componente entra nos 51 artigos de ajuda.
- **Página do artigo:** compartilhar, relacionados, caixa do autor e explicativos do Manim nos posts de finanças.

### 5.6 Ajuda (`ajuda/*`, `HelpSearch.tsx`)
- **Busca:** atalho `/` para focar.
- **Categorias:** ícone por categoria.
- **Estado vazio:** ícone e fragmento do hero.
- **Feedback "Isto ajudou?":** vai para o Apps Script, numa aba separada.

### 5.7 Global
- **Logo:** `preload` no `Logo` do header. A prop é `preload`, não `priority` (`Logo.tsx:20`).
- **Header:**
  - sombra ao rolar, feita em CSS;
  - haste do fio como progresso de leitura;
  - no desktop, mega-menu de Recursos e Soluções com ícones.
- **Navegador e seleção:**
  - `theme-color` acompanhando o fundo (carbono ou papel);
  - revisar `colorScheme`/`themeColor` em `layout.tsx`;
  - `::selection` em verde-vivo sobre carbono.
- **CTA fixo no celular:**
  - barra de 48 px ou mais com WhatsApp, que some perto do rodapé e do formulário;
  - `padding-bottom` e `scroll-padding` reservados.
- **Rodapé:** CNPJ, endereço, horário, redes, selos, meios de pagamento e "voltar ao topo".
- **`/seguranca`:**
  - reaproveita o texto que já existe em `/termos#seguranca`;
  - afirma **só o que o time técnico comprovar**: LGPD, backups, controle de acesso, onde os dados ficam;
  - entra em sitemap, `llms.txt`/`llms-full.txt`, rodapé e JSON-LD.
- **404 e erro:** busca da Ajuda, links principais e fragmentos do hero.

---

## 6. Roteiro do hero (desktop, ~2,6 s)

| # | t (ms) | O que acontece | Easing / duração |
|---|---|---|---|
| 0 | 0 | O servidor entrega H1 e CTA legíveis, sem animar. Fundo carbono e fragmentos espalhados. | n/a |
| 1 | 0–400 | A aurora verde estática entra. | `--ease-out-quart`, 400 |
| 2 | 200–1000 | Os fragmentos "respiram" na bagunça (±6 px, ±2°). | `--ease-in-out-cubic`, 800 |
| 3 | 700–1500 | Os fragmentos encaixam, com stagger de 90 ms e leve overshoot. | `--ease-out-back`, 520 cada |
| 4 | 1400–1900 | A haste do "$" desce e assina o painel; cada cartão ganha o carimbo "lançado". | `--ease-out-expo`, 500 |
| 5 | 1800–2400 | O total conta até o valor final (ex.: R$ 48.240), em Instrument Sans `tnum`. | `--ease-out-expo`, 600 |
| 6 | 2400–2600 | O botão recebe um único pulso de luz. | `--ease-out-quart`, 200 |

- **Celular (375 px):**
  - 5 fragmentos, empilhados acima do painel;
  - ~1,8 s, sem os passos 2 e 6;
  - a animação só começa depois do LCP.
- **Movimento reduzido, sem JS ou em navegador antigo:** painel montado, total final, haste desenhada e carimbos fixos.

---

## 7. Arquitetura técnica (em cima do código atual)

### 7.1 Tokens e CSS
- **F0: só aliases.** Os tokens semânticos no formato do tweakcn apontam para os atuais (por exemplo `--background: var(--bg)`, `--foreground: var(--ink)`, `--primary: var(--green)`, `--ring`, `--chart-1..5`, `--radius`). Nada visual muda.
- **Paleta nova:** entra por `[data-theme="dark"]` nas seções escuras e pelos valores novos dos tokens, junto com o hero.
- **`globals.css` (3.997 linhas):**
  - **não usar `@layer` agora**, porque CSS fora de layer venceria tudo e `home.css`/`editorial.css` passariam a sobrescrever o resto;
  - com a regressão visual já ativa, mover blocos por área sem mudar a ordem de import, e apagar CSS morto (cobertura do Chrome + Playwright);
  - se ainda valer a pena, só então envolver o legado num único `@layer legacy`.
- **Cache:** `motion.css` com tokens de easing e duração. Cabeçalho `Cache-Control: public, max-age=31536000, immutable` para fontes, vídeos e `icons.svg` em `next.config.ts`; hoje o `headers()` só trata `/api`.

### 7.2 Componentes: o mínimo de JS no navegador
| Componente | Como | JS |
|---|---|---|
| `Icon` | server, `<use href>` | 0 |
| `HeroChaos` | server + CSS (`fill-mode: backwards`) | 0 |
| `CountUp` | client, ~15 linhas, `Intl` BRL | < 1 KB |
| `ProductBento` | `<details name>` ou rádios + `:has()` | 0 |
| `MonyChat` | server + CSS | 0 |
| `TimeQuestion` (a pergunta das horas) | client | ~1 KB |
| `BillingToggle` | rádios + `:has()` | 0 |
| `LoopVideo` | server; toca só quando visível, com botão de pausa (WCAG 2.2.2) | dentro do `enhance.ts` |
| `StickyCta` | CSS + observer no `enhance.ts` | dentro do `enhance.ts` |
| `enhance.ts` | **um único módulo** para os observers: seção vista, CTA fixo, vídeo visível | ~2–3 KB |

A estimativa total fica em ~5–7 KB comprimidos, com folga no orçamento de +15 KB. **Biblioteca de animação só se algo não couber; então uma só**:
- `motion` (`animateMini`), **ou**
- `anime.js` (`createDrawable`).

### 7.3 Vídeo (pasta `video/`, fora do bundle)
- **Licença primeiro (4.4).** O caminho padrão é **Shotreel Pro ou premotio** (testar os dois com a mesma tela) para loops de tela e **Motion Canvas** para explicativos e a faixa líquida. **Remotion** entra se couber na regra das 3 pessoas ou se o custo for aprovado; nesse caso, as composições importam os tokens e componentes do site e são regeneradas quando a UI muda.
- **Formatos:**
  - WebM (VP9/AV1) + MP4 H.264, 1280×720;
  - ≤ 400 KB por loop e < 1 MB na demo;
  - pôster AVIF e legendas `.vtt` quando houver fala.
- **Na página:** `muted playsinline loop preload="none"`, nunca como LCP, e JSON-LD `VideoObject`.
- **CSP:** vídeos em `public/` passam por `default-src 'self'`. Se forem para um CDN, adicionar `media-src`.
- **GIFs:** um script Node com `gifenc` gera GIFs para o comercial usar no WhatsApp e em e-mail.

### 7.4 Medição (sem disparar eventos em dobro)
- `data-cta="hero|bento|planos-ouro|final|sticky|ad-form|ad-whatsapp…"` em todo `WhatsAppCta`. O `Ref` correspondente vai no texto da mensagem.
- **O listener delegado do `MetaPixel.tsx` continua sendo o único** que dispara `Contact`. Ele passa a ler `dataset.cta` e a mandar o valor como parâmetro. Nenhum `onClick` no `WhatsAppCta`.
- O link `wa.me` direto em `termos/page.tsx` passa a usar o `WhatsAppCta`.
- **"Seção vista"** vai por `trackCustom` só no Meta, não no pixel da OpenAI.
- **LGPD:**
  - decidir o banner de consentimento **antes** de ampliar os eventos (hoje o PageView dispara sem banner);
  - ajustar o texto do formulário e a política, porque Pixel e CAPI enviam o telefone com hash e a base legal precisa estar registrada.

### 7.5 Faixa líquida do fechamento (o efeito do vídeo do post)
- **Versão 1, CSS:**
  - 9 colunas no desktop e 5 no celular, altura de até 160 px no celular;
  - cada coluna é uma camada com **gradiente estático** (tons de verde e carbono, matiz ±40°), com o dobro da altura;
  - a animação **move só `transform`** (translate e rotate lentos, com atrasos diferentes), no máximo 3 colunas por vez;
  - blur fixo numa camada interna;
  - `mix-blend-mode` só no desktop;
  - pausa fora da tela e fica parada com movimento reduzido.
- **Versão 2, vídeo:** se a versão 1 não convencer, um loop de 4–6 s renderizado no Motion Canvas (shader GLSL) ou no Blender, em WebM de 300–700 KB com pôster AVIF e máscara CSS nas colunas.
- **Descartado:** WebGL na página e `@property` de cor animada.

### 7.6 Qualidade e CI (não existe hoje: sem `.github/`, sem Playwright)
- **Ferramentas:** `@playwright/test` e `@lhci/cli` com `webServer: npm run build && npm run start`, e `exclude: ["e2e/**"]` no vitest.
- **Playwright:**
  - capturas de 1440/1024/390/360 px;
  - teclado, foco, movimento reduzido e JS desligado;
  - sem rolagem horizontal.
- **Lighthouse CI:**
  - 3 URLs, 3 rodadas, perfil mobile;
  - performance ≥ 0,95, LCP ≤ 1800, CLS ≤ 0,05;
  - pixels de terceiros bloqueados no CI, porque mudam a nota de 72 para 99.
- **Tamanho do JS:** um script soma o gzip de `.next/static/chunks`, já que o Next 16 não imprime o First Load JS.
- **Workflow:** `.github/workflows/ci.yml` com `npm ci`, `npm run check`, Playwright e `lhci`.
- **Rollback:** flag de ambiente `NEXT_PUBLIC_HOME_V2` para o hero e a home novos, porque este branch é o que está no ar.

---

## 8. Fases e PRs

Trilha A (conversão) define a prioridade. Trilha B (marca) segue em paralelo, sempre atrás de uma flag.

| Fase | PRs | Entrega | Pronto quando |
|---|---|---|---|
| **F0 Base (1 semana)** | PR0a medição · PR0b CI · PR0c tokens | `data-cta`, `Ref` na mensagem, coluna `origem`, seção vista, logo com `preload`, PNG da `/ad` trocado, tempo de resposta medido · Playwright + Lighthouse CI + baseline visual · aliases de tokens + `motion.css` + sprite de ícones | Site visualmente igual, funil coletando, CI verde |
| **F1 `/ad` v2 (2 semanas)** | PR1a form · PR1b página | Lead salvo no passo 1 com atualização pelo `submissionId`, botão direto de WhatsApp, copy corrigida, prova mínima, CTA fixo | Lead canário: 1 linha, atualização no passo 2, WhatsApp abre, Pixel e CAPI com o mesmo ID |
| **F2 Oferta e prova na home** | PR2a planos · PR2b prova · PR2c CTA no conteúdo | Alternância, recibo, orientação de plano, cancelamento, FAQ de objeções, bloco de prova com "quem te atende" e "aberto agora", CTA contextual no blog e na ajuda | JSON-LD `Offer` idêntico; 92 rotas sem regressão de SEO |
| **F3 `/ad/[segmento]`** | PR3 | 2–3 segmentos com mais verba | Grupos de anúncio apontando para as novas URLs |
| **F4 Marca na home (flag)** | PR4a fonte e paleta · PR4b hero · PR4c fechamento · PR4d fio | Apfel Grotezk, `[data-theme="dark"]`, hero "caos → ordem" em CSS, faixa de prova, fio na `SaleStory` e no header, faixa líquida | LCP ≤ 1,8 s, CLS < 0,05, estado parado bonito; flag ligada após comparar antes e depois |
| **F5 Miolo e templates** | PR5a bento · PR5b Mony · PR5c segmentos · PR5d recursos/blog/ajuda · PR5e header/rodapé/`/seguranca`/404 | Bento com hotspots, faixa Mony, segmentos com acento e objeto-assinatura, pergunta das horas, mega-menu, `/seguranca` | +15 KB de JS no máximo; teclado completo |
| **F6 Vídeo (paralelo a partir da F1)** | `video/**` | Loops do bento, demo da `/ad`, GIFs, still 3D da logo, vinheta Manim | Dentro do orçamento de peso; legendas e pausa |
| **F7 Testes** | contínuo | A fila de testes da seção 2.3 | Reuniões / R$ comparadas com a base |

Em cada fase, também ficam prontos:
- as capturas com moldura CSS e os loops do Shotreel/premotio para anúncios;
- os decks por segmento no SlidShift;
- os follow-ups e o retargeting.

---

## 9. Checklist de QA

### 9.1 Lacunas que o Checklist Design aponta
| Página | Item | Hoje | Onde resolve |
|---|---|---|---|
| Landing | Prova logo abaixo da dobra | Falta | F2/F4 |
| Landing | Hero com produto | Mock pequeno | F4 |
| Landing | Objeções no FAQ | Parcial | F2 |
| Landing | CTA repetido no fim | Ok | Manter |
| Planos | Política de cancelamento | Falta | F2 |
| Planos | Selo de pagamento e meios aceitos | Falta | F2/F5 |
| Planos | Mensal/anual com desconto | Os dois juntos | F2 |
| Planos | Duração do teste | Não há teste | "Reunião sem custo" explicada no lugar |
| Header | Muda ao rolar; ícones nos links | Não | F5 |
| Rodapé | Selos, contato, voltar ao topo, pagamentos | Parcial | F5 |
| Blog | Compartilhar, relacionados, conversão | Parcial | F2/F5 |
| Recursos | Visual e depoimento por recurso | Falta | F5/F6 |
| Segurança | LGPD, dados, acesso, backups | Só em `/termos` | F5 (`/seguranca`) |
| Comparação | Tabela honesta, depoimento de quem migrou | Só "ERP ou planilha" | Futuro, com revisão jurídica |

### 9.2 Leis de UX como critério de aceite
| Lei | Onde | Como verificar |
|---|---|---|
| Hick / Choice Overload | Planos, menu | Um preço por card, orientação em duas linhas, ≤ 6 itens no menu |
| Von Restorff | Ouro, CTA | Só um elemento verde cheio por tela |
| Serial Position | Home | CTA no hero e no fim; prova no começo e no fim |
| Peak-End | Fechamento | O fechamento é o pico 3; nada compete antes |
| Fitts | Celular | CTA fixo ≥ 48 px, na zona do polegar |
| Goal-Gradient / Zeigarnik | `/ad` | 2 passos com progresso; o passo 1 já salva |
| Tesler | Migração, fiscal | O texto diz que a complexidade fica com o MoneySystem |
| Jakob | Header, planos, FAQ | Padrões de SaaS; a criatividade fica no conteúdo, não na navegação |
| Doherty | Interações | Resposta visual < 400 ms |
| Miller / Chunking | Listas | ≤ 5–7 itens por grupo |
| Aesthetic-Usability | Tudo | Revisão visual antes de cada PR |
| Proximidade / Região comum / Similaridade | Cards, tabelas | Mesmo estilo para a mesma função |
| Paradox of the Active User | Ajuda | Busca primeiro, atalho `/` |
| Selective Attention | Hero | Nada que pareça anúncio perto do CTA |

### 9.3 Por PR
- `npm run check` verde, Playwright verde e Lighthouse CI dentro do orçamento.
- **As 92 rotas:** title, description, canonical, H1/H2 e JSON-LD comparados com a base.
- **Fluxo de lead:** canário, uma linha, atualização no passo 2, WhatsApp abre e o mesmo `submissionId` no Pixel e na CAPI.
- **Contraste:** AA nas seções claras e escuras, inclusive no foco.

---

## 10. O que precisa do time
Isto é **pré-requisito da F1 e da F2**: cada item precisa de um responsável e de uma data.

- **Prova:**
  - 3 depoimentos de oficina em vídeo vertical de 20 s, mais 5–10 de outros segmentos, com **autorização por escrito que cubra anúncio pago**;
  - fotos da equipe de suporte, com autorização;
  - logos de clientes que autorizem aparecer.
- **Atendimento:**
  - horário oficial de atendimento;
  - tempo de primeira resposta medido.
- **Produto:**
  - gravações de tela 1080p ou mais de cada módulo, com dados fictícios;
  - 3–5 conversas reais da Mony, anonimizadas e aprovadas.
- **Números:** clientes ativos e notas emitidas por mês, só se comprováveis.
- **Jurídico:**
  - política de cancelamento;
  - limites da "migração gratuita";
  - texto LGPD do formulário;
  - o conteúdo de `/seguranca`.
- **Decisões:** quantas pessoas vão mexer nos vídeos (licença do Remotion) e o banner de consentimento.

---

## 11. Riscos e o que não fazer
- **Não** quebrar as 8 primeiras colunas da planilha. A mudança do passo 1 é aditiva (atualização pelo `submissionId`) e testada com canário.
- **Não** usar WebGL, `@property` de cor animada ou `filter` animado.
- **Não** instalar mais de uma biblioteca de animação nem o `@remotion/player`.
- **Não** inventar depoimentos, números, conversas da Mony ou selos de segurança.
- **Não** usar "você está perdendo dinheiro" nem atributos pessoais em anúncio (política da Meta).
- **Não** prometer tempo de resposta sem medição nem "sem robôs" ao lado da Mony.
- **Hero escuro:** pode parecer "cripto" para dono de oficina. Por isso o miolo é claro, o produto aparece no hero, a mudança fica atrás de uma flag e o teste claro × escuro roda na `/ad`. Se o escuro não ganhar com folga, ele fica só no fechamento.
- **Licenças:**
  - Remotion: por pessoa acima de 3;
  - Storyset: atribuição;
  - SVG Repo: por ícone;
  - Shotreel: Pro para uso comercial;
  - Apfel Grotezk: OFL.

---

## 12. Anexos
- **Biblioteca reaproveitável (41 fichas, 3 guias e um índice):** [`/Users/abel/Documents/biblioteca-design/README.md`](/Users/abel/Documents/biblioteca-design/README.md).
  Ela é a fonte mais atual. Onde divergir da pesquisa inicial, vale a biblioteca.
- **Pesquisa dos 20 sites e 14 repositórios:** preços, licenças, versões, tamanhos, curvas, catálogo da Collletttivo e checklists (primeira versão; a biblioteca acima é mais atual), em [docs/pesquisa-recursos.md](docs/pesquisa-recursos.md).
- **Revisões:**
  - [conversão](docs/revisoes/conversao.md)
  - [técnica](docs/revisoes/tecnica.md)
  - [criativa](docs/revisoes/criativa.md)

---

## 13. O que as revisões mudaram

| Tema | v1 | v2 | Origem |
|---|---|---|---|
| Ordem das fases | Fundamentos de CSS → `/ad` → hero → miolo → planos | Medição enxuta → `/ad` v2 → oferta e prova → `/ad/[segmento]` → marca (flag) → miolo | Conversão |
| Métrica principal | Cliques em CTA | Reuniões agendadas por R$, com `Ref` e `origem` | Conversão |
| A/B | Genérico | Só mudanças grandes, fila de 4 testes, cálculo de amostra | Conversão |
| Formulário `/ad` | 2 passos, envio no fim | Lead salvo no passo 1, passo 2 opcional | Conversão |
| Copy `/ad` | Sem mudança | "Sem robôs" × Mony, "35 anos" da LunarFilm, SLA medido, novo H1 e CTA | Conversão |
| Calculadora | R$ perdidos × preço do Ouro | Uma pergunta, resultado em horas, sem comparar preço | Conversão + Criativa |
| Quiz de plano | Sim | Cortado; duas linhas de orientação | Conversão |
| Novas frentes | — | `/ad/[segmento]`, botão direto de WhatsApp, retargeting, follow-up, CTA nos 51 artigos de ajuda | Conversão |
| O fio | Linha verde genérica | Haste do "$" da logo | Criativa |
| Clímax do hero | Fragmentos voando | Fragmentos com R$ que **somam**; roteiro em 7 passos | Criativa |
| `HeroChaos` | WAAPI/JS | CSS com o HTML final no servidor; só o contador em JS | Criativa + Técnica |
| Paleta e tipografia | Sem escala; texto branco possível sobre verde | Texto carbono sobre verde, 3 tokens novos, escala de H1/H2/eyebrow | Criativa + Técnica |
| Ritmo da home | 10 blocos | 9 blocos, 3 picos, problema + pergunta em split sticky, prova + migração + equipe juntas | Criativa |
| Tour | Abas com JS | Bento com `<details>`/`:has()`, sem repetir telas da `SaleStory` | Criativa + Técnica |
| Segmentos | Cor + blob | Acento em oklch, objeto-assinatura, micro-história, View Transition | Criativa |
| Pesquisa nas abas (3 agents Sonnet) | DjectStudio para mockups; Ronzino sem `tnum`; Lottie light "ok" | DjectStudio sem mockups (vira Blender + CSS); Ronzino com `tnum`; `spring()` do Motion gerando `linear()` em build; premotio como alternativa de vídeo; Inspicado e Vibrant como referência; termos do SlidShift e do affectUI Pro conferidos | Biblioteca |
| Recursos | Storyset em 404/ajuda; DjectStudio no site | Storyset dispensável; DjectStudio fora do site; Neat duotone nos módulos; vinheta Manim; GIFs para o comercial; Motion Canvas como padrão de vídeo | Criativa |
| Faixa líquida | `@property` em `conic-gradient` animado | Camadas estáticas movidas por `transform`, 5 colunas no celular | Técnica + Criativa |
| CSS | `@layer` na F0 | Sem `@layer`; mover blocos só depois da regressão visual | Técnica |
| Fatos corrigidos | `priority`, `next/font/local`, "Playwright já usado" | `preload`; Instrument Sans via Google; CI do zero; `Contact` sai do `MetaPixel`; `/termos#seguranca` existe; OG só na raiz | Técnica |
| Faltava | — | Cache `immutable`, `VideoObject`, `.vtt`, botão de pausa, flag de rollback, LGPD e consentimento, contraste no escuro, `/seguranca` no sitemap e no `llms` | Técnica + Conversão |

---

## 14. Execução (17/12/2026)

Tudo abaixo está no branch `redesign/visual-ordem`, ainda **sem commit**. Verificado com `npm run check` (lint, tipos,
81 testes unitários, build de 105 páginas), Playwright (96 testes em 1440/1024/390/360) e Lighthouse CI.

| Medida | Antes | Agora |
|---|---|---|
| Lighthouse mobile `/` · `/ad` · `/solucoes/automotivo` | 99 · 100 · 100 | 100 · 100 · 100 (acessibilidade 100 nas três) |
| LCP `/` (Lighthouse CI local) | 1,69 s (produção) | 1,06 s |
| CLS | 0 | 0 |
| JS comprimido da home | 165,9 KB | 160,5 KB |
| Vulnerabilidades em produção (`npm audit --omit=dev`) | Next 16.2.12 com RCE crítica | 0 (Next 16.5.3, sharp 0.35.5) |

**Feito, por fase**
- **F0:** `data-cta` + `Ref:` em todos os links de WhatsApp (`WhatsAppCta`, `createWhatsAppUrl`); `MetaPixel` manda a origem
  em `content_category`; logo do header com `preload`; tokens e aliases em `src/app/motion.css`; sprite Lucide
  `public/icons.svg` (70 ícones, `scripts/build-icons.mjs`); cache `immutable` para ícones, fontes e vídeos; CI
  (`.github/workflows/ci.yml`, Playwright, Lighthouse CI, `npm run size`).
- **F1:** `/ad` v2 com lead salvo no passo 1 e passo 2 por `submissionId`, botão direto de WhatsApp, copy corrigida,
  imagem AVIF de 30 KB no lugar do PNG de 465 KB, CTA fixo no celular. `Code.gs` com `create`/`update`/`feedback`.
- **F2:** planos com alternância anual/mensal (rádios + `:has()`), cartões recibo, orientação em 3 linhas, tabela
  comparativa, FAQ com preço e segurança; prova + migração; `ContentCta` em blog e ajuda; `/seguranca`.
- **F3:** `/ad/oficinas`, `/ad/autopecas`, `/ad/peliculas-e-ppf` (noindex).
- **F4:** Apfel Grotezk (Mittel, OFL) nos títulos; hero escuro com a soma em CSS + contador; fio no header (progresso),
  na migração e no fechamento; faixa líquida em CSS. Home antiga preservada: `NEXT_PUBLIC_HOME_V2=0` volta para ela.
- **F5:** bento com hotspots nas telas reais, faixa da Mony, trilho de 12 segmentos com acento oklch, pergunta das
  horas, segmentos e recursos com ícone/acento/micro-história/3 passos, ajuda com atalho `/`, ícones e "Isto ajudou?",
  blog com compartilhar, relacionados, autor e OG por post, 404/erro novos, rodapé com "voltar ao topo".
- **F6:** `video/hero-gif.mjs` gera o GIF da soma (`video/out/hero-soma.gif`, ~560 KB) com `gifenc`.

**Não feito de propósito**
- Mega-menu do header (Jakob: o menu atual já tem 6 itens) e View Transition entre segmentos (precisa de flag
  experimental do React no Next).
- "Seção vista" no Meta: espera a decisão do banner de consentimento (7.4).

**Antes de publicar**
1. Fazer o deploy do novo `integrations/google-apps-script/Code.gs` (nova versão da mesma implantação). Sem isso, o
   passo 2 da `/ad` e o feedback da ajuda falham.
2. Mandar um lead canário em produção (9.3).
3. Jurídico: texto LGPD do formulário, `/seguranca` e a remoção do "até 5 minutos" em `/termos` (a data da página não mudou).

**Esperando o time (seção 10)** — o site já está preparado e não mostra nada enquanto faltar:
- `SUPPORT_HOURS` e `MEASURED_RESPONSE_TIME` em `src/lib/site.ts` (horário e selo "aberto agora");
- `CANCELLATION_POLICY` em `src/content/home.ts`; respostas de fidelidade, implantação e contador para o FAQ;
- logos de clientes (faixa de prova), depoimentos, fotos da equipe, conversas reais da Mony;
- gravações de tela para os loops do bento e a demo da `/ad`; CNPJ e endereço para o rodapé;
- confirmar o "Em 20 minutos" da `/ad/oficinas`.
