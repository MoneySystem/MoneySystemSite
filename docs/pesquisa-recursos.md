# Inventário de recursos de design e animação para moneysystem.com.br

Levantamento feito em 16/12/2026. Os sites foram visitados com WebFetch e com o navegador embutido, porque lapa.ninja, checklist.design e animista são SPAs ou bloqueiam bots. Os repositórios foram consultados com `gh api`, versões e licenças com `npm view` e tamanhos com a API do bundlephobia e o jsDelivr.

Restrições do site que serviram de filtro: Next 16 com App Router e React 19, CSS puro, nenhuma dependência de cliente além de React, Lighthouse mobile 99 e CSP com `script-src 'self' 'unsafe-inline'` mais Facebook e OpenAI Ads, sem `unsafe-eval` e sem `wasm-unsafe-eval`.

---

## 0. Fonte da lista: thecreativesystem.io

- Hoje `thecreativesystem.io` (e o `www.`) responde **302 → https://pamelys.com/**. É uma plataforma brasileira de vídeo com IA ("Refaça um formato viral em 5 minutos"), plano de R$169/mês, operada pela VLT GROUP LLC.
- A página em si não traz mais nenhuma lista de recursos, e não achei cache indexado com a lista original.
- **Conclusão:** era uma página de curadoria de links e o domínio agora redireciona para um produto. Nada a aproveitar além da lista que você já tem.

---

## A) 20 sites de design

### 1. Lapa Ninja: https://www.lapa.ninja
- **O que é:** galeria com 7.597 landing pages, 3.582 páginas internas (pricing, features, FAQ, changelog…) e 37.074 seções (hero, pricing 452, FAQ 428, stats 407, footer 1.179, CTA 1.840, how-it-works 544). Também tem fontes, templates, livros, "Agent Skills" e um MCP.
- **Preço:** navegar é grátis, com anúncios. O **Lapa Pro custa US$9/mês** e dá boards ilimitados, zero anúncios e **MCP para Claude/Cursor/Codex** pesquisarem a biblioteca.
- **Licença:** é só inspiração. Os sites pertencem aos donos e não há nada para baixar ou copiar.
- **Categorias úteis:** SaaS (727), Fintech (73), Finance (380), Productivity (1.008), Bento Grid (75), e as páginas `/pages/pricing/` (172) e `/elements/stats/` (407).
- **Referências escolhidas para ERP/fintech/SMB:**

| Site | Lapa | URL real | Por que olhar |
|---|---|---|---|
| **Square** | https://www.lapa.ninja/post/squareup-2/ | https://squareup.com/us/en | POS, pagamentos, faturamento, banco e folha para SMB: é o paralelo mais direto do Money System (vendas → financeiro) |
| **Acctual** | https://www.lapa.ninja/post/acctual-2/ | https://www.acctual.com | Contas a pagar e a receber e emissão de faturas: hero e "fluxo" de AP/AR |
| **Billow** | https://www.lapa.ninja/post/billow/ | https://www.billow.so | Leads, propostas, projetos, faturas, CRM e finanças em um lugar: narrativa "tudo integrado" igual à de um ERP |
| **Gusto** | https://www.lapa.ninja/post/gusto-5/ | https://gusto.com | Folha e RH para SMB, com tom humano e acessível em produto financeiro sério |
| **Stripe** / **Plaid** | https://www.lapa.ninja/post/stripe-1/ · https://www.lapa.ninja/post/plaid-2/ | https://stripe.com · https://plaid.com | Padrão-ouro de fintech: gradientes, diagramas de fluxo de dinheiro, tipografia |
| (extra) **Column** | https://www.lapa.ninja/post/column-2/ | https://column.com | Banco "para desenvolvedores", com estética editorial sóbria |

- **Usos:**
  1. Benchmark de hero e prova social em SaaS/Fintech.
  2. Galeria `/elements/pricing/` para comparar tabelas de preço.
  3. Ligar o MCP do Pro e pedir ao agente "pricing pages de fintech com toggle mensal/anual".

### 2. DesignBookmark: https://designbookmark.com
- **O que é:** diretório de ferramentas e recursos (~2.900 entradas em 59 categorias: Design, AI, Dev, No-code, Marketing, Productivity…), com seções de apps para Mac/Windows e extensões do Chrome. Muitas entradas são patrocinadas.
- **Preço:** grátis. O login Google sincroniza os favoritos e há newsletter semanal.
- **Licença:** nenhuma (só agrega links).
- **Usos:**
  1. Descobrir ferramentas pontuais (compressor, gerador de mockup, OG image).
  2. Usar como ponto de partida para achar alternativas.
  3. Valor baixo para o site em si.

### 3. Shotreel: https://shotreel.app
- **O que é:** app web que transforma screenshots em **vídeos de showcase em loop**: 174 templates (spin, stack, scroll, orbit…), 16:9 ou 9:16, com fundo, texto, logo e áudio configuráveis. O loop é contínuo.
- **Preço e licença:**
  - **Free:** 20 templates, 720p, 5 exports/mês **com marca d'água**, e **apenas uso pessoal e não comercial**.
  - **Pro:** US$9/mês ou **US$149 vitalício**, com 174 templates, 1080p/2K/4K, sem marca e **com licença comercial, sem atribuição**.
  - Em qualquer plano é proibido revender os templates.
- **Exporta:** MP4, **WebM**, GIF e sequência de PNG, a 30 ou 60 fps.
- **Usos:**
  1. Gerar em poucos minutos um **loop WebM/MP4 leve das telas do ERP** (PDV → financeiro → relatório) para o hero ou a seção "como funciona", usando `<video muted autoplay loop playsinline poster>` com `preload="none"`.
  2. Fazer reels 9:16 para anúncios no Meta. É um atalho comparado ao Remotion; o custo é o Pro.

### 4. Slidshift: https://slidshift.com
- **O que é:** biblioteca de 1.180 slides prontos em 45 categorias (intro, problem, pricing, charts…), copiados para Figma (com auto-layout), Figma Slides, PowerPoint/Keynote (.pptx editável) e Google Slides. Também copia como **HTML limpo para IAs** (Claude/ChatGPT).
- **Preço:**
  - **Free:** 135 slides, 20 por dia, exige conta.
  - **Pro:** US$12/mês ou US$96/ano, com tudo, 50 por dia e um **MCP beta**.
- **Licença:** a home não declara os termos. Ler `/terms` antes de usar comercialmente.
- **Usos:**
  1. Deck comercial e de onboarding para revendas e contadores parceiros.
  2. Layouts de "pricing slide" e "comparativo" como referência para seções do site.
  3. A galeria de decks reais (earnings, investor day) serve de inspiração para infográficos.

### 5. DjectStudio: https://djectstudio.com
- **O que é:** loja de assets feitos por humanos: templates Framer, UI kits Figma, componentes de código (Next.js/React/Astro/**Tailwind**), pitch decks, ícones e mockups. São 67 produtos, e o estúdio também aceita trabalho sob encomenda.
- **Preço:** itens grátis ou de US$24 a US$99. O **All-Access custa US$149/ano** e cobre 51 produtos.
- **Licença** (https://djectstudio.com/license):
  - A licença padrão permite uso comercial e projetos de clientes em **projetos ilimitados**, sem atribuição obrigatória e **sem redistribuição**.
  - Para usar o asset dentro de **produtos vendidos a muitos compradores (SaaS/app pago)**, é preciso a **licença Extended**, que só alguns produtos oferecem.
  - Cada assento cobre uma pessoa.
- **Usos:**
  1. Mockups de dispositivo (notebook/celular) para enquadrar screenshots do ERP. O uso no site de marketing é coberto pela licença padrão.
  2. Inspiração de UI kits.
  3. Os componentes de código usam Tailwind, então **não servem direto** para o seu CSS puro.

### 6. Color Hunt: https://colorhunt.co
- **O que é:** paletas curadas de **4 cores** com tags de cor, mood (Pastel, Dark, Neon, Gradient…), estação e tema. Ordena por New, Popular ou Random, tem coleção pessoal, criador de paletas e extensão do Chrome.
- **Preço:** grátis.
- **Licença:** não há licença declarada nas paletas. Cores não são protegíveis, então o uso é livre na prática.
- **Usos:**
  1. Achar acentos para os gráficos e indicadores (por exemplo uma paleta "Navy/Teal" para `--chart-1..4`).
  2. Testar variações sazonais (Black Friday, Natal).
  3. Validar sempre o contraste WCAG por conta própria, porque o site não faz isso.

### 7. Huemint: https://huemint.com
- **Como funciona:** você escolhe um **template de uso** (Brand, Website, Gradient, Illustration, Bootstrap…). Cada cor tem um **papel** (fundo → primeiro plano → acento), e uma **matriz de adjacência** define o contraste desejado entre cada par, em ΔE CIE: 0 é sem relação, 1 é contraste mínimo e 100 é máximo.
- **Três modelos geram as paletas:**
  - **Transformer** encoder-decoder, que gera um "pixel token" por vez de um codebook de 4.096, com top-p 0,8.
  - **Difusão (DDPM)**, que recebe a matriz como embedding e foi treinada com cores travadas.
  - **Random**, uma baseline que amostra cores de designers e filtra pela matriz.
- **Controles:** a **temperatura** vai de 0 (paleta "média", mais provável) a 2,4 (mais criativa e menos fiel ao contraste). Dá para **travar** swatches e gerar de novo, e enviar um design próprio, desde que use só cores chapadas.
- **API:** `POST https://api.huemint.com/color` com `mode`, `num_colors` (2–12), `temperature`, `num_results`, `adjacency` e `palette` (as travadas).
- **Licença:** a API pública é **apenas para uso não comercial** e sem garantia. A ferramenta web é grátis, e as cores geradas não têm restrição prática.
- **Usos:**
  1. Travar o azul/verde atual da marca e gerar acentos e fundos coerentes com o contraste desejado.
  2. Usar o modo "Website" para gerar fundo, superfície, texto e CTA de uma página de campanha.
  3. Usar o modo "Gradient" para o hero ou a faixa de painéis.

### 8. tweakcn: https://tweakcn.com
- **O que é:** editor visual de temas para **shadcn/ui + Tailwind**. É código aberto, **Apache-2.0**, com 10,6k★ (https://github.com/jnsahaj/tweakcn), traz presets e tem geração de tema por IA com pagamento em `/pricing`. A página de preços não carregou, então limites e valores não foram confirmados.
- **O que exporta** (conferido em `utils/theme-style-generator.ts`):
  - Um bloco `:root { … }` e outro `.dark { … }` com:
    - **Cores:** `--background`, `--foreground`, `--card(-foreground)`, `--popover(-foreground)`, `--primary(-foreground)`, `--secondary(-foreground)`, `--muted(-foreground)`, `--accent(-foreground)`, `--destructive(-foreground)`, `--border`, `--input`, `--ring`, `--chart-1..5` e 8 variáveis `--sidebar-*`.
    - **Fontes:** `--font-sans`, `--font-serif`, `--font-mono`.
    - **Raio:** `--radius`.
    - **Sombras cruas:** `--shadow-x/y/blur/spread/opacity/color`.
    - **Sombras compostas:** `--shadow-2xs … --shadow-2xl`.
    - **Tracking e espaçamento:** `--tracking-normal` (mais a escala `--tracking-*`) e `--spacing`.
  - Formato de cor escolhível entre **hex, rgb, hsl e oklch** (o padrão atual é oklch).
  - Opcionalmente um bloco **`@theme inline { --color-*: var(--*) … }`** do Tailwind v4, ou a variante v3.
- **Dá para usar sem shadcn?** **Sim.** O resultado é CSS custom properties puro. Basta copiar o `:root`/`.dark`, ignorar o `@theme inline` e mapear os tokens nos seus seletores (`.btn{background:var(--primary);color:var(--primary-foreground)}`).
- **Usos:**
  1. Desenhar visualmente um tema claro e escuro (inclusive sombras e raio) e colar os tokens no `globals.css`.
  2. Gerar a escala `--chart-1..5` para os gráficos em HTML/CSS.
  3. Usar como "design token playground" para discutir com stakeholders.

### 9. SVG Repo: https://www.svgrepo.com
- **O que é:** mais de 500 mil SVGs abertos em mais de 6 mil coleções, com editor no navegador (cor, padding, rotação), download em SVG ou PNG, plugin Figma e MCP. Download grátis e sem cadastro.
- **Licença** (https://www.svgrepo.com/page/licensing/): **varia por ícone**, então é preciso conferir a página de cada um.
  - **SVG Repo License:** é a padrão. Permite uso comercial, **atribuição opcional** e proíbe revender o arquivo tal como está.
  - **CC0/PD:** livre.
  - **MIT, Apache, GPL, MPL ou OFL:** manter o aviso de licença.
  - **CC BY / BY-SA:** **atribuição obrigatória**.
  - **CC BY-NC:** **proibido uso comercial**.
  - **Logo:** regras do dono da marca. É o caso de logos de bancos, Pix e bandeiras de cartão.
- **Usos:**
  1. Ícones pontuais (por exemplo "nota fiscal", "balança", "código de barras") quando o set principal não tiver.
  2. Logos de meios de pagamento no rodapé ("Aceitamos…"), respeitando a licença Logo e o manual de cada marca. Para o Pix, use o arquivo oficial do BCB.
  3. Antes de commitar, registrar a licença de cada SVG em um comentário.

### 10. Icônes: https://icones.js.org
- **O que é:** explorador de ícones de Anthony Fu, MIT, sobre o **Iconify**. São 289 coleções e cerca de 600 mil ícones segundo a API do Iconify hoje. Lucide (ISC), Tabler (MIT, 6.991), Phosphor (MIT, 9.072), Material Symbols (Apache 2.0), Heroicons (MIT), Iconoir (MIT), Remix (Apache) e Fluent (MIT) são permissivas. Solar e Streamline são **CC BY 4.0, com atribuição**.
- **Recursos:** busca fuzzy e semântica local, **desenhar para buscar**, filtro por variante (Line/Filled/Duotone/Animated), "Bag" para seleção múltipla que exporta **sprite SVG**, fonte de ícones ou zip de componentes, e cópia como SVG, Symbol, PNG, data URL, **componente React** e UnoCSS. Funciona como PWA offline. Grátis.
- **Licença:** a do app é MIT, mas **cada coleção tem a sua**, exibida na página do set.
- **Usos:**
  1. Montar um **sprite SVG único** (`<svg><symbol id=…>`) com os cerca de 30 ícones do site e servir como arquivo estático `/icons.svg` com `<use href>`. Não adiciona JS nem dependência e não conflita com a CSP.
  2. Copiar ícones como JSX inline para os componentes React Server Components.
  3. Padronizar em **uma** coleção MIT/ISC, como Lucide ou Tabler, para manter coerência de traço.

### 11. Neat Icons: https://neaticons.com
- **O que é:** 1.446 ícones únicos × **6 estilos** = 8.676: **Rounded Line, Rounded Solid, Rounded Duotone, Rounded Twotone, Sharp Line e Sharp Solid**. Todos têm **animação de hover**. Formatos SVG, variantes Figma e pacote npm React, mais um MCP para agentes.
- **Preço:**
  - **Free:** 201 ícones nos 6 estilos, SVG e React.
  - **Personal:** US$49, pagamento único, todos os ícones e Figma.
  - **Team:** US$129 para 5 assentos.
  - Venda final, sem reembolso.
- **Licença** (https://neaticons.com/license):
  - Uso comercial incluído, **sem atribuição**. Permite editar, recolorir e combinar.
  - Proíbe redistribuir como set, fonte, UI kit ou template.
  - **Proíbe usar em logo ou marca.**
- **Usos:**
  1. Os 201 grátis cobrem bem um site institucional. O estilo duotone dá cara própria aos cards de módulos (Vendas, Estoque, Financeiro, Fiscal).
  2. As animações de hover podem dar microinteração nos cards. Verificar se o pacote React traz JS de animação; se trouxer, prefira o SVG mais CSS próprio.
  3. Evitar o pacote npm para manter "zero client deps" e copiar os SVGs.

### 12. Storyset: https://storyset.com
- **O que é:** ilustrações da Freepik em 5 estilos: **Rafiki, Bro, Amico, Pana e Cuate**. Dá para editar cor, fundo (oculto, simples ou detalhado) e camadas, e **animar** no editor online. Categorias: business, technology, people, education, medical…
- **Exporta:**
  - Estáticas em **SVG ou PNG**.
  - Animadas em **HTML (SVG inline + CSS)**, **GIF ou MP4**. GIF e MP4 não combinam entrada e loop no mesmo arquivo.
- **Licença** (https://storyset.com/terms e https://storyset.com/faqs):
  - Grátis **com atribuição obrigatória sempre**. Na prática, um crédito com link para storyset.com próximo da imagem ou no rodapé.
  - A atribuição só some com **Flaticon Premium**.
  - Proíbe revender, sublicenciar, usar como logo ou marca e dar a entender endosso.
- **Usos:**
  1. Ilustrações para **empty states, 404 e blog** (por exemplo "Business plan", "Invoice", "Analytics"). Recolorir para a paleta da marca e exportar SVG otimizado.
  2. O export "HTML animado" é SVG mais CSS e, portanto, **compatível com a CSP** (não usa JS). Ainda assim, use pouco, porque o estilo Freepik é muito reconhecível e "genérico".
  3. Não usar no hero: um screenshot real do produto converte melhor, como diz o próprio checklist.design.

### 13. Blobmaker: https://www.blobmaker.app
- **O que é:** gerador de **blobs SVG orgânicos** da z creative labs. Os controles são **complexidade** (número de pontos), **contraste** (variação) e cor. Baixa SVG ou copia o código. Grátis e hoje faz parte do **Haikei.app**, que também gera ondas, camadas e gradientes.
- **Licença:** nenhuma declarada para o output. É forma gerada, de uso livre na prática.
- **Usos:**
  1. Máscaras e fundos orgânicos atrás de screenshots ou fotos de clientes, com SVG inline de poucos bytes.
  2. Animar entre 2 ou 3 blobs com CSS `d: path()` (Chrome/Firefox) ou `clip-path: path()`, sem JS.
  3. Fazer um "glow" de fundo com `filter: blur()` a partir de um blob, que é mais leve do que uma imagem.

### 14. Animista: https://animista.net
- **O que é:** biblioteca de animações **CSS** sob demanda. Você ajusta duração, timing function, atraso, iterações, direção e fill-mode e copia a classe com `@keyframes`, minificada e com Autoprefixer. O download de `animista.css` só funciona no Chrome. O código gerado é **"free for personal and commercial usage"** sob a **FreeBSD License**.
- **Categorias e grupos:**
  - **Basic:** scale-up, scale-down, rotate, rotate-scale, rotate-90, flip, flip-2, flip-scale, flip-scale-2, swing, slide, slide-bck, slide-fwd, slide-rotate, shadow-drop, shadow-drop-2, shadow-pop, shadow-inset.
  - **Entrances:** scale-in, rotate-in, rotate-in-2, swirl-in, flip-in, slit-in, slide-in, slide-in-fwd, slide-in-bck, slide-in-blurred, slide-in-elliptic, bounce-in, roll-in, roll-in-blurred, tilt-in, tilt-in-fwd, swing-in, fade-in, puff-in, flicker-in.
  - **Exits:** os mesmos padrões com `-out`, sem tilt.
  - **Text:** tracking-in, tracking-out, focus-in, blur-out, flicker, shadow-drop, shadow-pop, pop-up.
  - **Attention:** vibrate, flicker, shake, jello, wobble, bounce, pulsate, blink.
  - **Background:** ken-burns, bg-pan, color-change.
- **Usos:**
  1. `tracking-in-expand` ou `focus-in-contract` em um título de seção, combinado com `animation-timeline: view()` para disparar na rolagem sem JS.
  2. `pulsate` sutil no badge "Novo" ou "Mais popular" do pricing.
  3. `bg-pan` em um gradiente de CTA.
  4. Sempre envolver em `@media (prefers-reduced-motion: no-preference)`.

### 15. easings.net: https://easings.net
- **O que é:** cheat sheet de 30 funções de easing, de Andrey Sitnik e Ivan Solovev. O repositório https://github.com/ai/easings.net é **GPL-3.0**, mas os valores `cubic-bezier` são números e não carregam licença.
- **Curvas:** Sine, Quad, Cubic, Quart, Quint, Expo, Circ, Back, Elastic e Bounce, cada uma em In, Out e InOut. **Elastic e Bounce (6 funções) não podem ser expressas em `cubic-bezier`**. Em CSS moderno dá para aproximá-las com `linear()`.

| Curva | easeOut | easeInOut | easeIn (ref.) |
|---|---|---|---|
| Sine | `cubic-bezier(0.61, 1, 0.88, 1)` | `cubic-bezier(0.37, 0, 0.63, 1)` | `(0.12, 0, 0.39, 0)` |
| Quad | `cubic-bezier(0.5, 1, 0.89, 1)` | `cubic-bezier(0.45, 0, 0.55, 1)` | `(0.11, 0, 0.5, 0)` |
| Cubic | `cubic-bezier(0.33, 1, 0.68, 1)` | `cubic-bezier(0.65, 0, 0.35, 1)` | `(0.32, 0, 0.67, 0)` |
| Quart | `cubic-bezier(0.25, 1, 0.5, 1)` | `cubic-bezier(0.76, 0, 0.24, 1)` | `(0.5, 0, 0.75, 0)` |
| Quint | `cubic-bezier(0.22, 1, 0.36, 1)` | `cubic-bezier(0.83, 0, 0.17, 1)` | `(0.64, 0, 0.78, 0)` |
| Expo | `cubic-bezier(0.16, 1, 0.3, 1)` | `cubic-bezier(0.87, 0, 0.13, 1)` | `(0.7, 0, 0.84, 0)` |
| Circ | `cubic-bezier(0, 0.55, 0.45, 1)` | `cubic-bezier(0.85, 0, 0.15, 1)` | `(0.55, 0, 1, 0.45)` |
| Back | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `cubic-bezier(0.68, -0.6, 0.32, 1.6)` | `(0.36, 0, 0.66, -0.56)` |
| Elastic / Bounce | não expressável | não expressável | não expressável |

- **Usos:** definir tokens como `--ease-out: cubic-bezier(0.22,1,0.36,1)` (Quint) para entradas, `--ease-in-out: cubic-bezier(0.65,0,0.35,1)` (Cubic) para transições de estado e `--ease-back: cubic-bezier(0.34,1.56,0.64,1)` para pops de badge e toggle.

### 16. affectUI: https://affectui.com
- **O que é:** 313 itens React para produtos de IA e SaaS, divididos em:
  - **Components:** Agent Tree, Approval Card, Tool Call Card, Data Table, Command Menu, Model Picker, Dialog, Button…
  - **Screens:** App Shell, Kanban, Analytics, Settings/Billing, Workflow Builder.
  - **Blocks:** Mission Control, Run Inspector, **Pricing Plans**.
  - **Illustrations:** Voice Orb, Model Orbit, World Map.
  - **Motion:** **Gradient Text, Number Ticker, Tilt Card, Grid Background, Shimmer Loader**.
- **Stack:** **cada item é um único `.tsx` sem Tailwind, sem biblioteca de animação e `dependencies: []`**. Instala pelo **shadcn CLI**, apontando para o registry `https://affectui.com/r/<item>.json`, ou via MCP. O shadcn não precisa estar instalado no projeto, só a CLI.
- **Detalhe técnico:** o Number Ticker, por exemplo, é `"use client"`, usa `Intl.NumberFormat` e **injeta estilos com `<style href="ui-number-ticker" precedence="default">`** (hoisting de stylesheet do React 19). Isso funciona no Next 16. Se a CSP restringir `style-src`, precisa de `'unsafe-inline'` ou nonce, porque o seu header atual só fala de `script-src`.
- **Preço e licença:** **75 itens grátis com licença MIT**. O Pro custa a partir de **US$249**, pagamento único, e os termos não aparecem na página.
- **Usos:**
  1. **Number Ticker** para os indicadores da home ("R$ 48.240 faturados"), configurado com `format={{style:'currency',currency:'BRL'}}` e `locale="pt-BR"`. Custa cerca de 8 kB de fonte, sem dependências.
  2. **Pricing Plans** e **Grid Background** como base, reescrevendo para os seus tokens.
  3. Como alternativa, copiar só a técnica (colunas de dígitos com `translateY`) para CSS puro.

### 17. Laws of UX: https://lawsofux.com
De Jon Yablonski. São 30 princípios:

1. **Aesthetic-Usability Effect:** design bonito é percebido como mais usável.
2. **Choice Overload:** opções demais paralisam.
3. **Chunking:** agrupar informação em blocos com significado.
4. **Cognitive Bias:** erros sistemáticos de raciocínio afetam decisões.
5. **Cognitive Load:** esforço mental para entender e usar a interface.
6. **Doherty Threshold:** a produtividade sobe quando a resposta vem em menos de ~400 ms.
7. **Fitts's Law:** o tempo para atingir um alvo depende da distância e do tamanho.
8. **Flow:** imersão focada e prazerosa na tarefa.
9. **Goal-Gradient Effect:** a motivação aumenta perto da meta.
10. **Hick's Law:** o tempo de decisão cresce com o número e a complexidade das opções.
11. **Jakob's Law:** o usuário espera que o seu site funcione como os que ele já conhece.
12. **Law of Common Region:** elementos dentro de uma área delimitada parecem um grupo.
13. **Law of Proximity:** elementos próximos parecem relacionados.
14. **Law of Prägnanz:** formas ambíguas são lidas na forma mais simples.
15. **Law of Similarity:** elementos semelhantes são agrupados.
16. **Law of Uniform Connectedness:** elementos conectados visualmente parecem mais relacionados.
17. **Mental Model:** a representação interna de como o sistema funciona.
18. **Miller's Law:** a memória de trabalho comporta ~7±2 itens.
19. **Occam's Razor:** prefira a explicação ou solução com menos suposições.
20. **Paradox of the Active User:** o usuário usa direto, sem ler manual.
21. **Pareto Principle:** 80% dos efeitos vêm de 20% das causas.
22. **Parkinson's Law:** a tarefa se expande até ocupar o tempo disponível.
23. **Peak-End Rule:** a experiência é julgada pelo pico e pelo final.
24. **Postel's Law:** seja liberal no que aceita e conservador no que envia.
25. **Selective Attention:** atenção só ao que é relevante para o objetivo.
26. **Serial Position Effect:** o primeiro e o último itens são os mais lembrados.
27. **Tesler's Law:** existe complexidade irredutível; alguém (sistema ou usuário) precisa absorvê-la.
28. **Von Restorff Effect:** o item diferente é o mais lembrado.
29. **Working Memory:** sistema que retém e manipula informação temporariamente.
30. **Zeigarnik Effect:** tarefas incompletas são mais lembradas.

**Aplicação no site:**
- **Hick e Choice Overload:** 3 planos no máximo, com um destacado (**Von Restorff**).
- **Serial Position:** o plano recomendado no meio ou no fim, e o CTA principal no início e no fim da página.
- **Jakob:** header e pricing nos padrões de SaaS.
- **Goal-Gradient:** um formulário de teste em etapas com progresso.
- **Peak-End:** a última seção é forte (prova social mais CTA).
- **Tesler:** o argumento de venda é "o ERP absorve a complexidade fiscal (NF-e, SPED) por você".
- **Doherty:** manter interações abaixo de 400 ms, o que já é atendido.

### 18. Checklist Design: https://www.checklist.design
- **O que é:** biblioteca de checklists de George Hatzis, patrocinada pela Mobbin. É grátis, tem plugin e skill para Figma e pode rodar como agent skill (`/skill`).
- **Seções:** Website (27), Web App (38), Design System (32), Mobile (28) e Flows (13).
- **Checklists pedidos:**
  - **Landing Page** (8): Headline (para um cético, 3 s) · Subheadline · Hero visual (**screenshot ou demo do produto supera ilustração abstrata**) · Primary CTA (um só) · Social proof (logo abaixo da dobra) · Key benefits (resultados, não features) · Objection handling (preço, complexidade, compromisso; **FAQ é o melhor formato**) · Repeated CTA no fim.
  - **Pricing** (7): Opções (assinatura ou avulso) · Features de cada plano · Caminho grátis (trial) com **duração do trial explícita** · Política de reembolso · Plano recomendado destacado · **Selo de segurança do processador de pagamento** · Frequência mensal ou anual (com desconto no anual).
  - **Footer** (13): Largura (full ou contida) · Estilo contrastante com o corpo · Links (estados e destinos) · Links legais e compliance · Logo ou nome (com tagline) · Hierarquia (agrupar só se houver muitos links) · Redes sociais · Links das lojas de app · **Certificações e selos de confiança** · Voltar ao topo (página longa) · Contato (e-mail, telefone, formulário) · Logos de parceiros · Meios de pagamento aceitos.
  - **Navigation/Header** (`/website/navigation`, 8): Logo · Estrutura (no máximo 2 níveis, visualmente distintos) · Posição consistente · Contraste com a página (mudar fundo ou sombra ao rolar) · CTA(s) com hierarquia · Versão mobile · Ícones junto dos links · Breadcrumbs.
  - **FAQ** (5): Informação útil para a decisão · Opções de contato (da mais fácil à mais trabalhosa) · Sumário se houver muitas perguntas · Busca · Navegação por tópico.
  - **Blog Post** (12): Título · Subtítulo · Thumbnail (seguindo a marca) · Autor (perfil clicável) · Conteúdo (responsivo) · Compartilhamento (fixo) · **Conteúdo de conversão para o produto** · Artigos relacionados · Opt-in de newsletter · Data · Tags · Comentários.
  - **Bônus relevantes:**
    - **Features** (6): agrupar por tarefa do usuário, benefício por feature, visual (GIF ou vídeo), depoimento por feature, CTA inline.
    - **Compare** (6): posicionamento honesto, tabela ✓/✗ só do que decide, diferenciais, depoimentos de quem migrou, comparação de preço se houver vantagem real, CTA. É útil para páginas "Money System vs Bling/Tiny/Omie".
    - **Security** (7): certificações, criptografia, residência de dados (LGPD, dados no Brasil), controle de acesso, divulgação de vulnerabilidades, histórico de incidentes, pentest.

### 19. Squoosh: https://squoosh.app
- **O que é:** compressor de imagens do Google Chrome Labs, **Apache-2.0** (https://github.com/GoogleChromeLabs/squoosh, ativo). Roda **100% local no navegador** via WASM.
- **Codecs no repositório:** MozJPEG, WebP, **AVIF**, **JPEG XL**, OxiPNG, PNG, QOI, **WebP2** (experimental), imagequant (redução de paleta), resize e hqx (pixel art), rotate e visdif.
- **Recursos:** comparação lado a lado com slider.
- **CLI:** o `@squoosh/cli` e o `libsquoosh` foram descontinuados. Para automação, use `sharp`, que o Next já usa.
- **Usos:**
  1. Ajustar manualmente o poster do vídeo do hero e as imagens LCP (AVIF/WebP com qualidade calibrada visualmente) antes de commitar em `/public`.
  2. Reduzir paleta de PNGs de UI (screenshots com poucas cores ficam até 70% menores com OxiPNG e imagequant).
  3. Gerar o OG image otimizado.

### 20. Collletttivo: https://www.collletttivo.it/typefaces
- **O que é:** coletivo italiano de tipografia. **Todas as 16 famílias são SIL OFL 1.1** (conferido no site e nos repositórios https://github.com/collletttivo). O uso comercial, web e self-host é livre. Pedem crédito "da melhor forma possível", o que é cortesia e não obrigação da OFL, e aceitam doação.
- **Catálogo:**

| Fonte | Autor | Pesos | Estilo |
|---|---|---|---|
| Borges | Matteo Bertin | 1 | display experimental em "labirinto" pixelado (ilegível de propósito) |
| **Ronzino** | Gorlero e Mazzaferro | 6 (Regular/Medium/Bold + oblíquas) | grotesca neutra "informacional", releitura do Arial |
| Aujournuit | Teo Gaudet | 5 + variável (largura) | display caligráfico orgânico, "tinta escorrida" |
| Absans | Valerio Monopoli | 1 | grotesca do início do séc. XX, delicada e elegante |
| **Mazius Display** | Alberto Casagrande | 4 | serifa de alto contraste com proporções old-style e 2 itálicos |
| Ribes | Luigi Gorlero | 3 | display com contraste invertido, anos 50/funk |
| **Mattone** | Nunzio Mazzaferro | 3 (Regular/Bold/Black) | sans larga e muito redonda, alta visibilidade, também serve para texto |
| Coconat | Sara Lavazza | 3 | flare, com bold estendido extremo |
| Sinistre | Jules Durand | 3 + variável | uncial/insular, celta (Latin e Cyrillic) |
| **Apfel Grotezk** | Luigi Gorlero | 5 (Regular/Mittel/Satt/Fett/Brukt) | sans redonda e arejada, neo-grotesca/geométrica, x-height enorme |
| Ortica | Ben Bovani | 4 (Linear e Angular) | serifa caligráfica, o bold feito só de segmentos retos |
| Messapia | Luca Marsano | 2 | experimental (séc. XIX mais humanista estendida) |
| **Halibut** | Matteo Maggi | 6 + variável (peso e largura) | serifa com eixo oblíquo, serifas afiadas, de condensada a expandida |
| **Sprat** | Ethan Nakache | 18 + variável (peso e largura) | serifa afiada de alto contraste (inspirada em Eric Gill), para títulos e logos |
| Sneaky Times | Jules Durand | 1 | Times com easter egg do "circle game" (piada) |
| **Necto Mono** | Marco Condello | 1 | monoespaçada de baixo contraste e terminais inclinados |

- **Diacríticos do português:** os sites só dizem "Supports Latin". Por isso **verifiquei os glifos nos arquivos-fonte `.glyphs`** de Ronzino, Apfel Grotezk, Mattone, Sprat, Halibut, Mazius, Absans, Necto Mono e Coconat. **Todas têm** `atilde`, `otilde`, `ccedilla`, `eacute`, `ecircumflex`, `acircumflex`, `ocircumflex`, `aacute`, `oacute`, `uacute`, `agrave`, `Atilde` e `Ccedilla`.
- **Atenção:** em nenhum desses arquivos encontrei feature `tnum` nem glifos `.tf` (algarismos tabulares). Para colunas de valores em R$, mantenha a fonte de texto atual ou use Necto Mono.
- **Três candidatas a display para fintech/ERP brasileira, séria e moderna:**
  1. **Ronzino.** É a escolha mais "séria": grotesca neutra e informacional com 6 estilos. Funciona como display em Medium/Bold com tracking negativo e combina com uma sans de texto. É o risco mais baixo.
  2. **Apfel Grotezk.** É a escolha "moderna e amigável" para SMB: redonda, x-height alta e boa leitura em títulos grandes de PT-BR com acentos. Fica entre a seriedade e a simpatia (Regular/Mittel/Satt/Fett).
  3. **Sprat** (ou **Halibut**). É a escolha "editorial premium": serifa afiada com eixos de peso e largura em arquivo variável. Dá autoridade de "banco/financeiro" em H1 e números grandes. Combine com uma sans neutra no corpo.
  - **Fora:** Mattone (larga e "pop" demais para financeiro), Mazius (bonita, mas de luxo e moda).
- **Implementação:** baixe os `.woff2` dos repositórios, carregue com `next/font/local`, use `subset` latin e `display: swap` e faça preload só do peso do H1, para preservar o LCP.

---

## B) 14 repositórios GitHub

Os tamanhos são min+gzip, medidos com o bundlephobia (pacote inteiro ou por export) e o jsDelivr.

| Repositório | Licença | Versão atual | Tipo | Tamanho web |
|---|---|---|---|---|
| remotion-dev/remotion | **Remotion License** (source-available) | v4.0.550 (14/12/2026) | build/render de vídeo (React) | `@remotion/player` ~115 kB gz, só se for embutir o player |
| remotion-dev/skills | sem SPDX (parte do Remotion) | contínuo | Agent Skills para Claude Code etc. | — |
| motion-canvas/motion-canvas | MIT | v3.17.2 (**dez/2024**, desenvolvimento lento) | editor e render de vídeo (TS/generators) | não se usa em runtime |
| motiondivision/motion | MIT | v15.0.3 | runtime (JS/React/Vue) | `animate` híbrido ~29,5 kB gz; **`animateMini` ~3,25 kB**; `scroll` ~3,9 kB; `inView` ~0,5 kB; `stagger` ~0,9 kB |
| franciscop/ola | MIT | 1.2.2 | runtime (interpolação de números) | **~0,7 kB gz** |
| juliangarnier/anime | MIT | **v5.1.0** (lançada em 16/12/2026) | runtime | `animate` ~13,9 kB; `waapi` ~4,8 kB; `stagger` ~4,7 kB; `onScroll` ~18 kB; `createDrawable` ~1 kB; `splitText` ~3,3 kB; bundle completo ~45,6 kB |
| ManimCommunity/manim | MIT | v0.22.1 (out/2026) | build/render (Python, ffmpeg) | — |
| jeremyckahn/shifty | MIT | 3.0.9 | runtime (motor de tween) | ~5,1 kB gz |
| jonobr1/two.js | MIT | v0.8.26 | runtime 2D (SVG, Canvas e WebGL) | ~52,8 kB gz |
| airbnb/lottie-web | MIT | 5.13.0 (último push **set/2025**) | runtime para JSON do After Effects | completo ~76,8 kB; **`lottie_light` ~46,5 kB** (só SVG); `@lottiefiles/dotlottie-web` ~32 kB **mais WASM de ~490 kB gz** |
| CreateJS/TweenJS | MIT | 1.0.0 (**2017**, abandonado) | runtime | ~8,5 kB gz |
| lume/lume | MIT | 0.3.0-alpha.46 (**alpha**) | runtime 3D (custom elements, Three.js e Solid) | puxa Three.js (~186 kB gz) mais Solid |
| mattdesl/gifenc | MIT | 1.0.3 (2024) | encoder de GIF (browser e Node) | ~3,9 kB gz |
| konvajs/konva | MIT (GitHub mostra NOASSERTION, mas o arquivo LICENSE é MIT) | 10.14.0 | runtime de canvas 2D interativo | ~57 kB gz |
| blender/blender | GPL-3.0-or-later (o programa; **os renders são seus**) | v5.3.1 | 3D offline | — |

### Detalhes e ideias para o site

**Remotion** (https://remotion.dev, https://github.com/remotion-dev/remotion)
- **O que faz:** cria vídeos em React (composições, `useCurrentFrame`, `interpolate`, `spring`), renderiza MP4, WebM, GIF e PNG por CLI, Lambda ou Cloud Run, e tem um Player embutível.
- **Licença** (LICENSE.md):
  - **Grátis** para indivíduos, **empresas com fins lucrativos de até 3 pessoas**, ONGs e avaliação.
  - **Acima disso é obrigatória a Company License**:
    - **Creators** a **US$25/mês por assento**, para quem cria vídeos manualmente, inclusive com agentes de IA.
    - **Automators** a US$0,01 por render, com mínimo de US$100/mês.
    - **Enterprise** a partir de US$500/mês.
  - **Remotion 5.0** (PR #3750, ainda aberto): **contractors e freelancers passam a contar no headcount**, e a licença fica vinculada a novos termos.
  - Agentes de IA não precisam de assento, mas as pessoas que os operam precisam.
  - Publicar o vídeo pronto no site não exige assento, e os vídeos continuam seus depois de cancelar.
  - **Se a Money System tiver 4 ou mais pessoas, incluindo freelancers no projeto, calcule US$25/mês por pessoa que mexe no projeto Remotion.**
- **remotion-dev/skills:** são Agent Skills oficiais (`npx remotion skills add` ou `npx skills add remotion-dev/skills`): `/remotion-best-practices`, `-create`, `-markup`, `-studio`, `-render`, `-maps`, `-elements`, `-captions`, `-saas`, `-interactivity`, `-docs`, `-license`, `-upgrade` e `-multimedia`. Servem para o Claude Code produzir composições corretas.
- **Ideia:** um **walkthrough de produto de 12–20 s** (PDV → nota fiscal → contas a receber → DRE) feito com os componentes reais do site (mesmo CSS e tokens). Renderizar em **WebM VP9/AV1 e MP4 H.264, 1280×720, menos de 1 MB**, com `<video muted loop playsinline preload="none" poster="…avif">` e carregamento após interação ou entrada na viewport.
  - O ganho sobre o Shotreel é que o vídeo é versionado em código e regenerável quando a UI mudar.
  - **Não embuta o `@remotion/player`** (115 kB gz): sirva o arquivo de vídeo.
  - Também serve para gerar os **OG images estáticos** (`renderStill`) e os reels para o Meta Ads.

**Motion Canvas** (https://github.com/motion-canvas/motion-canvas)
- **O que faz:** usa generators em TypeScript e um editor com preview em tempo real. É focado em animações vetoriais explicativas sincronizadas com locução, suporta **shaders GLSL em nós** (docs em `/docs/shaders`) e exporta sequência de imagens ou vídeo via plugin ffmpeg.
- **Licença:** MIT, sem a restrição de headcount do Remotion.
- **Ressalva:** a última release foi em dez/2024.
- **Ideia:** um **vídeo explicativo "como uma venda vira lançamento contábil"** (diagrama de fluxo animado), renderizado offline. Também pode **pré-renderizar a faixa de "liquid shader"** como vídeo em loop (ver a seção C).

**Motion** (https://motion.dev, antigo Framer Motion)
- **Licença:** MIT. O Motion+ é pago e só para exemplos e Studio.
- **Ideia:** `animateMini` (~3,3 kB, sobre WAAPI) junto com `inView` (~0,5 kB) para entradas em stagger dos cards e do painel da home. `animate` híbrido só se precisar de transforms independentes ou springs.
- **CSP:** sem eval, então ok.
- **Avaliação:** é a opção de runtime mais "barata e moderna", mas **CSS scroll-driven animations (`animation-timeline: view()`) mais `@starting-style` já cobrem 90% disso sem JS**.

**Ola** (https://github.com/franciscop/ola)
- **O que faz:** interpola números de forma suave e assíncrona (`pos.set({y:100})` e depois ler `pos.y`). Tem ~0,7 kB.
- **Ideia:** o **contador dos indicadores** da home (faturamento, notas emitidas), com `Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})` em um `requestAnimationFrame`. É mais leve do que qualquer outra lib.
- **Observação:** um `rAF` com easing escrito à mão (~15 linhas) dá o mesmo resultado sem dependência.

**Anime.js** (https://animejs.com)
- **O que faz:** v5.1.0 lançada hoje (16/12/2026), com guia de migração v4→v5 nas releases. Os módulos incluem animate, createTimeline, onScroll, **createDrawable** (desenhar SVG), **morphTo**, **splitText** e scrambleText, waapi, Draggable, Layout, spring e stagger. Tem editor visual.
- **Licença:** MIT.
- **Ideia:**
  1. `createDrawable` (~1 kB) mais `waapi` para **"desenhar" o fluxo da venda em SVG** na seção de rolagem.
  2. `splitText` e `stagger` para o H1.
- **Custo:** ~5–15 kB gz, dependendo dos imports. Para um contador simples é exagero.

**Manim** (https://www.manim.community)
- **O que faz:** framework Python de animações matemáticas (3Blue1Brown) que renderiza MP4, GIF e PNG.
- **Ajuste ao site:** fraco.
- **Melhor uso:** um vídeo curto de blog ou YouTube explicando **juros compostos, margem de contribuição, ponto de equilíbrio ou cálculo de DIFAL** com gráficos e equações animadas, ou exportar frames estáticos como ilustrações de artigos.

**Shifty** (https://github.com/jeremyckahn/shifty)
- **O que faz:** motor de tween minimalista (~5 kB) com Promise e `async/await` e easings de Penner.
- **Ideia:** sequenciar `await tween(...)` de uma pequena demo "nota emitida ✓" passo a passo.
- **Avaliação:** redundante se você usa WAAPI nativo (`element.animate().finished`).

**Two.js** (https://two.js.org)
- **O que faz:** API de desenho 2D agnóstica de renderer (SVG, Canvas e WebGL), ~53 kB.
- **Ideia:** um gráfico ou partículas "moedas fluindo" no hero.
- **Avaliação:** pesado para o ganho. SVG mais CSS resolve.

**Lottie** (https://github.com/airbnb/lottie-web)
- **O que faz:** reproduz JSON exportado do After Effects via Bodymovin. Use **`lottie_light`** (~46 kB, só SVG, **sem expressões**).
- **Cuidados de CSP:**
  - O build completo usa `eval`/`new Function` nas expressões e **viola a CSP sem `'unsafe-eval'`**.
  - O **dotLottie** exige WASM (~490 kB gz) e, portanto, **`'wasm-unsafe-eval'`** na `script-src`. Por padrão ele busca o WASM em uma CDN, o que exige `connect-src`; para self-host, use `setWasmUrl`.
- **Ideia:** ícones animados pontuais (check de sucesso no formulário).
- **Avaliação:** para este site, **SVG mais CSS ou SMIL faz o mesmo com 0 kB de runtime**. Só use Lottie se um designer entregar animações do AE.

**TweenJS / CreateJS** (https://github.com/CreateJS/TweenJS)
- **O que faz:** tweening do ecossistema CreateJS. A última release é de **2017**, então está efetivamente abandonado.
- **Avaliação:** não use. O único uso concebível é manter um banner HTML5 legado. Para tudo o resto, WAAPI ou Motion.

**LUME** (https://lume.io)
- **O que faz:** elementos HTML 3D (`<lume-box>`, cenas WebGL e CSS3D) sobre Three.js e Solid. Está em **alpha**.
- **Avaliação:** pior encaixe em peso (Three.js ~186 kB gz).
- **Melhor uso:** prototipar fora do site um "cartão ou maquininha 3D" e **exportar como imagem ou vídeo estático**. Nunca em produção nesta landing.

**gifenc** (https://github.com/mattdesl/gifenc)
- **O que faz:** encoder de GIF rápido (~9 kB raw, ~3,9 kB gz) para browser e Node, com quantização PnnQuant e workers. Funciona melhor com gráficos chapados do que com fotos.
- **Ideia:** um **script Node em build** que gera **GIFs leves de micro-demos da UI** (como o ticker de indicadores ou o fluxo PDV → NF-e) para **e-mail marketing, WhatsApp, README, Google Business Profile e marketplaces**, onde vídeo não toca.
- **Ideia complementar:** um "baixar meu resumo animado" no simulador de preço, gerado no cliente.

**Konva** (https://konvajs.org)
- **O que faz:** canvas 2D com scene graph, eventos, drag, transform e export (~57 kB).
- **Ideia:** um **simulador interativo** (por exemplo arrastar produtos para um "carrinho de PDV" e ver o estoque e o caixa mudarem).
- **Avaliação:** só se a interatividade for o argumento de venda. Fica caro para LCP e INP. Prefira uma rota separada e carregada sob demanda.

**Blender** (https://www.blender.org)
- **O que faz:** o programa é GPL, mas os renders são livres de licença.
- **Avaliação:** encaixe nulo em runtime.
- **Melhor uso:** renderizar **mockups 3D de dispositivos** (notebook, celular e a maquininha ou impressora fiscal com a tela do ERP mapeada como textura), cenas isométricas e **loops de líquido ou tecido** para o hero. Exporte em **AVIF ou WebP estático** ou como um vídeo de 3–5 s em loop.

---

## C) O efeito do vídeo do X ("The New Liquid Intelligence", hero escuro com 9 painéis verticais de shader líquido e cromático)

Não localizei o post nem a página de origem: buscas por "The New Liquid Intelligence" não retornaram nada. A análise abaixo é técnica.

**Opção 1: CSS puro.** É a recomendada por causa do Lighthouse 99 e da CSP.
- Use 9 `<div>` em `display:grid; grid-template-columns:repeat(9,1fr)`.
- Cada painel recebe `background: conic-gradient(from var(--a) at 50% var(--y), …)` ou radiais sobrepostas com cores da marca.
- Registre `@property --a { syntax:'<angle>'; inherits:false; initial-value:0deg }` e um `--y` `<percentage>`, e anime com `@keyframes` (`--a: 0deg → 360deg`), aplicando `animation-delay` diferente por painel com `nth-child` para a defasagem.
- Para o aspecto "líquido", aplique `filter: blur(24px) saturate(1.4)` em uma camada interna e `mix-blend-mode: screen` ou `overlay`. Um `background-size: 200% 200%` mais um `bg-pan` (Animista) dá movimento extra.
- O custo é zero JS e funciona com a CSP atual.
- **Cuidados:**
  - `filter: blur` animado é pesado em GPU mobile. Anime só transform, opacity e custom properties de gradiente, e deixe o blur estático.
  - Use `content-visibility:auto`, pause fora da tela com `animation-play-state` e um IntersectionObserver de 10 linhas, e respeite `prefers-reduced-motion`.
- `SVG feTurbulence + feDisplacementMap` dá um líquido mais real, mas é caro em CPU. Evite animar.

**Opção 2: vídeo pré-renderizado.** Tem a melhor fidelidade com o menor risco.
- Renderize o shader offline no **Motion Canvas** (shaders GLSL em nós, MIT), no **Remotion** (canvas ou WebGL; atenção à licença) ou no **Blender** (simulação de fluido ou ruído procedural).
- Exporte um loop de 4–6 s em WebM AV1 ou VP9 de ~300–700 kB com poster AVIF. As 9 colunas podem ser um único vídeo com máscara CSS (`mask-image: repeating-linear-gradient`) ou `gap` sobre o vídeo.
- Não pesa no LCP se o poster for o LCP e o vídeo carregar depois.

**Opção 3: WebGL "na mão".**
- Um `<canvas>` com **um fragment shader de ~40 linhas** (ruído simplex mais domain warping mais aberração cromática por canal RGB, e `floor(uv.x*9.)` para os 9 painéis com offset de tempo cada) dá ~2–3 kB de JS.
- Não usa eval, então é compatível com a CSP. Precisa de fallback CSS ou poster para quem não tem WebGL ou usa reduced-motion.
- **Nenhum dos 14 repositórios é necessário para isso.** Two.js (WebGL 2D, sem shaders customizados simples) e LUME (Three.js, ~186 kB) resolveriam com muito peso extra. Konva é Canvas 2D e seria lento para um efeito por pixel.

**Para animar parâmetros:** Motion `animateMini` ou anime.js `waapi` podem animar as custom properties da opção 1 de forma interativa (reagindo ao mouse ou ao scroll). Ola pode suavizar o valor do mouse que alimenta o uniform do shader da opção 3.

**Recomendação:** use a opção 1 se a faixa for decorativa. Use a opção 2 com Motion Canvas se quiser o look exato do vídeo. Use a opção 3 só se houver interação (reagir ao cursor) e alguém do time puder manter o GLSL.

---

## D) Resumo prioritário para o site

| Prioridade | Recurso | Ação concreta | Custo de runtime |
|---|---|---|---|
| Alta | checklist.design | Auditar home, pricing, nav, footer e FAQ com os itens listados (selos de segurança e pagamento, duração do trial, CTA repetido, FAQ na landing) | 0 |
| Alta | easings.net | Criar tokens `--ease-*` (Quint/Expo out, Cubic inOut, Back out) | 0 |
| Alta | Icônes | Montar um sprite SVG com uma coleção MIT/ISC (Lucide ou Tabler) | 0 JS |
| Alta | Squoosh | Calibrar AVIF/WebP das imagens LCP e do poster | 0 |
| Média | Collletttivo | Testar Ronzino, Apfel Grotezk e Sprat como display via `next/font/local` (OFL, acentos verificados, sem `tnum`) | ~20–40 kB woff2 por peso |
| Média | Remotion ou Shotreel | Vídeo de walkthrough do produto (WebM/MP4 < 1 MB, poster AVIF) | 0 JS; checar a licença Remotion (equipe de 4 ou mais = US$25/assento/mês) |
| Média | tweakcn | Desenhar tema claro e escuro e colar o `:root`/`.dark` (sem shadcn) | 0 |
| Média | Laws of UX | Aplicar Hick, Von Restorff, Serial Position e Tesler no pricing e no copy | 0 |
| Média | affectUI ou Ola | Number Ticker em BRL para os indicadores (affectUI MIT ~8 kB de fonte ou Ola ~0,7 kB) | ≤ 1–3 kB |
| Baixa | Animista, Blobmaker, Huemint, Color Hunt | Microanimações CSS, blobs de fundo, paletas de campanha | 0 |
| Baixa | Storyset | Só para empty states, 404 e blog, **com atribuição** | 0 |
| Baixa | gifenc, Manim, Blender | GIFs para e-mail e WhatsApp, vídeos explicativos de blog, mockups 3D renderizados | 0 no site |
| Evitar | TweenJS, LUME, Konva/Two.js no hero, lottie-web completo, dotLottie | Abandonado, pesado ou conflita com a CSP | 50–500 kB |
