# Revisão criativa: plano "Ordem Viva" (MoneySystem)

## Veredito
Conceito certo e honesto para o público, mas ainda **seguro**: "caos vira ordem" é o clichê nº 1 de ERP e, sem um dispositivo gráfico próprio, qualquer concorrente faz igual. O que o torna ownable está escondido na logo: o **traço vertical do "$"** (as hastes finas no topo e na base do M). Transforme isso no "fio". O resto do plano é tecnicamente sólido; faltam um clímax numérico claro e menos "mini-wows" competindo.

## O que está forte
- Escuro nas pontas e papel no miolo (3.1): legibilidade para 35–60 anos e picos de Peak-End.
- Hero e faixa líquida sem WebGL, CSS puro (7.5, v1): decisão correta.
- Tokens de easing, `motion.css`, "zero biblioteca" por padrão (7.1, 7.4).
- Regra "verde é a única cor de marca; âmbar e vermelho só dentro do produto" (3).
- Não usar lottie, lume, konva, two.js, shifty, TweenJS no runtime (4.2) está certo; não force.

## O que está fraco (por prioridade)

**1. O "fio" é genérico (3, 5.1 itens 1/3/10).** Uma linha verde que costura a página é um recurso comum. Torne-o a **haste do "$" da logo**: vertical, fina (2 px desktop, 1,5 px mobile), `--verde-vivo` sobre escuro e `--verde` sobre papel. Ela cai no hero e "assina" o M, vira a régua de progresso da `SaleStory` e termina como o traço do botão final. Mais um uso barato: no header, a haste do logo se preenche conforme a rolagem (`animation-timeline: scroll()`).

**2. O caos precisa ter dinheiro dentro (5.1 item 1).** Fragmento sem valor não conta nada. Cada pedaço traz um **valor em R$** ("R$ 1.240 fiado do João", "boleto R$ 3.870 vence sexta"). Ao encaixar, os valores **somam** num total que conta (R$ 48.240). O clímax é esse número, não a animação de voo. Papel rasgado e fonte manuscrita (só no caos) contra grade limpa e tabular (na ordem) deixam a metáfora legível sem texto.

**3. Hero com JS desnecessário (7.2 `HeroChaos`, FLIP/WAAPI).** Faça em **CSS puro**: cada fragmento tem `--dx --dy --r` e `@keyframes` que vai de `translate(var(--dx),var(--dy)) rotate(var(--r))` até `none`, `animation-fill-mode: backwards`. O HTML SSR já é o estado final, então sem JS e com `prefers-reduced-motion` vê o painel pronto, sem flash nem CLS. Economiza 3–4 KB do orçamento de 15 KB.

**4. Cor do botão (3, paleta).** Texto branco sobre `#5AB334` dá ~2,9:1 (reprova AA). Use texto `--carbono` sobre verde (~8:1) ou fundo `#2F7D1E` com branco. Refinar:
- `--verde-vivo`: `#A8EC5E` (mais luminoso no escuro).
- `--carbono-3`: `#222A23` (linhas e bordas no escuro).
- `--papel-2`: `#ECEAE0` (cartões sobre papel).
- Adicionar `--tinta-3: #5B635B` só para legendas ≥15 px.

**5. Tipografia sem escala definida (3).** Apfel é boa escolha (redonda, humana). Proposta:
- H1: Apfel Mittel/500, `clamp(2.5rem, 1.2rem + 6vw, 6rem)`, line-height 0.98, tracking -0.035em; mobile nunca abaixo de 40 px.
- H2: 500, `clamp(2rem, 1.2rem + 3.4vw, 3.75rem)`, -0.028em.
- Eyebrow: Instrument Sans 600, 13 px, caixa-alta, +0.12em, com a haste verde antes.
- Corpo 18/1,6; números grandes **sempre em Instrument Sans 600 `tnum`**, nunca em Apfel (sem tabulares). Um peso só de display no preload.

**6. Ritmo da home com 3 "wows" disputando e 3 seções dizendo o mesmo (5.1).** Ver seção abaixo.

**7. Calculadora "quanto custa a bagunça" (5.1 item 2) é risco de credibilidade.** Resultado inventado com ar de promessa. Mantenha, mas com valores padrão vazios, rótulo "sua conta, não a nossa" e sem comparar com o preço do Ouro na mesma linha.

**8. Faixa líquida com 9 colunas (7.5).** Cuidado com GPU no celular: 5 colunas no mobile, altura ≤ 160 px, `mix-blend-mode` só no desktop, `@property` animado em ≤ 3 colunas por vez. Dê sentido: **cada coluna é uma cor de acento de segmento** (tons de verde, matiz ±40°), e o texto "13 jeitos de trabalhar, uma só ordem" fica por cima.

## Storyboard do hero (desktop; ~2,6 s)
| # | t (ms) | O que acontece | Easing / duração |
|---|---|---|---|
| 0 | 0 | HTML SSR visível: H1 e CTA já legíveis (é o LCP, sem animar opacidade do H1). Fundo carbono, fragmentos espalhados, `opacity .9` | n/a |
| 1 | 0–400 | Aurora verde sobe no canto (gradiente radial, `opacity` e `transform`) | `--ease-out-quart`, 400 |
| 2 | 200–1000 | Fragmentos "respiram" na bagunça (±6 px, rotação ±2°) para parecerem papel solto | `--ease-in-out-cubic`, 800 |
| 3 | 700–1500 | Fragmentos voam ao slot, stagger 90 ms, leve overshoot | `--ease-out-back`, 520 cada |
| 4 | 1400–1900 | A haste do "$" desce do topo e "assina" o painel; cada cartão ganha carimbo verde "lançado" | `--ease-out-expo`, 500 |
| 5 | 1800–2400 | O total soma e conta até R$ 48.240 (rAF 15 linhas, `Intl` BRL) | `--ease-out-expo`, 600 |
| 6 | 2400–2600 | Botão primário recebe pulso único de luz | `--ease-out-quart`, 200 |

- **Estático / reduzido / sem JS:** painel montado, total final, haste desenhada, sem carimbo animado, sem aurora em movimento. O hero precisa ser bonito parado: é o que o Lighthouse e 20% dos usuários veem.
- **Mobile (375):** 5 fragmentos (não 8), empilhados acima do painel, 1,8 s no total (passos 2 e 6 cortados), sem hover, sem parallax; animação inicia só depois do LCP (`animation-delay` 120 ms).

## Ritmo da home, seção a seção (5.1)
1. **Hero (escuro)**: pico 1. Faixa de prova logo abaixo, em papel, **descanso curto**.
2. **Problema + calculadora**: fundir em **um split sticky** (esquerda: 4 dores rolando; direita: calculadora fixa). Hoje são 2 seções do mesmo assunto.
3. **"Você registra uma vez" / fio**: pico 2, onde a haste faz o trabalho. Padrão: sticky split, texto à esquerda, o registro virando 5 telas à direita; mobile: scroll-snap horizontal (como no plano).
4. **Tour**: **corte** a `SaleStory` e o tour de repetir telas: o fio mostra o fluxo, o tour mostra a tela real. Layout em **bento 2×3** com um card grande (Painel) e cinco menores; clique abre hotspots.
5. **Mony**: **respiro escuro curto** (carbono-2), conversa de WhatsApp em verde-WhatsApp só no balão. É o segundo ponto de contraste.
6. **Segmentos**: **faixa horizontal com scroll-snap** (13 cartões), não grid 6 + "ver todos". Cada cartão leva o acento do segmento (6).
7. **Prova + Migração + Quem te atende**: fundir em **um bloco**, citação grande de depoimento (Instrument 28–32 px), foto e linha do tempo curta. Três seções de prova diluem.
8. **Planos**: **olho descansa aqui**: papel, muito respiro, cartões "recibo" (borda picotada via `mask`), um preço por vez.
9. **FAQ**: acordeão simples, coluna estreita.
10. **Fechamento (escuro)**: pico 3, faixa líquida + fio chegando ao botão. Não repita outro efeito antes disso.

Uau principal = hero (soma). Uau secundário = fio. Fechamento = assinatura. O resto é quieto de propósito.

## Recursos sub-aproveitados
- **Neat Icons (duotone)**: use o duotone nos 6 módulos do bento em `--verde` + `--verde-vivo`; é o que dá cara própria aos cards; Lucide só para a UI.
- **Blobmaker**: fraco como "fundo". Melhor uso: **a silhueta do tapete/cena de cada segmento** e a máscara da foto da equipe de suporte. Uma forma por segmento, seed fixa, 300–600 bytes.
- **Storyset**: o estilo Freepik quebra o tom editorial e exige crédito. Faça 404/ajuda com **ícone Neat + fragmentos do hero** (reuso). "Não usar" é aceitável; só mantenha se o crédito for aceito pela marca.
- **DjectStudio**: no runtime o ideal é **moldura de dispositivo em CSS** (peso ~0). Use os mockups para OG, anúncios, deck e GIFs, onde imagem pesa menos.
- **SlidShift**: além do deck, gere o **PDF/Slides de reunião por segmento** com o mesmo fio e carimbo.
- **Blender**: renderize o **M da logo em 3D com haste líquida** (still para OG/avatar/WhatsApp) e o loop do fechamento só se o CSS não convencer. Ótimo uso para a marca; baixo risco.
- **Manim**: use também uma **vinheta de 3 s da marca** (a haste desenhando o "$") para início de vídeos e Reels.
- **gifenc**: sendo o público do WhatsApp, é o formato mais próximo do canal: GIFs do hero (soma) e da Mony em 400 KB para mandar no atendimento.
- **Motion Canvas**: bom para renderizar o shader líquido offline; não precisa de Remotion para isso (evita licença).
- **Huemint/Color Hunt/tweakcn**: servem para o **sistema de acentos de segmento** (abaixo) e para um painel de tokens para stakeholders; nada além disso.
- **Animista**: `text-focus-in` e blur cansam o leitor de 50 anos; use só `pulsate` (selo "Mais popular") e `tracking-in` curto nos H2.
- **AffectUI**: copie a técnica do Number Ticker (colunas de dígitos `translateY`) no total do hero e nos indicadores; não instale o componente (injeta `<style>` por React 19).
- **Shifty, TweenJS, two.js, lume, konva, lottie**: "não usar" está correto. Two.js só se for gerar arte estática de campanha.
- **Laws of UX / Checklist Design / Squoosh / Easings**: bem cobertos.

## Páginas de segmento: personalidade barata (5.4)
Um **registro de dados** por segmento em `solutions.ts`, sem componente novo:
- **Acento**: `--acc: oklch(0.80 0.16 <matiz>)` com L e C fixos e só o matiz variando (±50° em torno do verde: do lima ao teal). Usado em apenas 3 lugares: ponto do eyebrow, ícone duotone e tapete (blob). **Botões continuam verde de marca**, então não fragmenta.
- **Objeto-assinatura**: um SVG (pneu, aliança, pedido gráfico, película) que vira um dos fragmentos do hero de caos. **Mesmo `HeroChaos`, dados trocados** (OS de oficina, etiqueta de joia, orçamento de gráfica).
- **Micro-história de uma linha** no hero: "Terça, 14h: o cliente pergunta se a peça chegou." Isso dá voz sem custo.
- **View Transition** na navegação entre segmentos, para o acento mudar de cor em 300 ms.
- Observação: o site mostra 12 rótulos de segmento no rodapé; o plano diz 13. Confirme a lista antes de definir matizes.

## Ideias "uau" baratas
1. **Total que soma** no hero (passo 5): memorável, zero peso.
2. **Haste do "$" como progresso de leitura** no header (CSS scroll-driven).
3. **Carimbo "lançado"** verde nos fragmentos e nos cartões de plano ("conferido").
4. **Cartões de plano como recibo picotado** (máscara radial na borda): motivo próprio e coerente com dinheiro.
5. **"Atendimento agora: aberto" com ponto pulsante**: prova de que há humanos do outro lado.
6. **Botão de WhatsApp que leva a seção de origem na mensagem** ("Oi, vim pela página de Oficinas, plano Ouro"): `data-cta` já existe; aumenta conversão e dá contexto ao comercial.
7. `::selection` verde-vivo sobre carbono, favicon com a haste, `theme-color` carbono no hero e papel no miolo (cores do navegador mobile acompanham).
8. Cursor nada: **zero efeitos que dependam de mouse**; 80% do tráfego é celular.
