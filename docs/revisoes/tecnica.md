# Revisão técnica do PLANO-MELHORIA.md

## Veredito
O plano é viável e bem ancorado no código, mas **subestima o orçamento de LCP** (hoje 1,69 s contra teto de 1,8 s: sobram 0,11 s) e **superestima o que cabe em +15 KB de JS** se tudo virar componente client. Tracking, CSP e CSS scroll-driven precisam de decisões antes da F2. A F0 está inchada: separe medição (barata) de refatoração de CSS (arriscada).

## Erros factuais no plano
- **"Logo lazy / `priority`"**: parcialmente certo. `src/components/Logo.tsx:20` usa `preload={priority}` (API do Next 16, não `priority`); sem a prop, `next/image` renderiza `loading="lazy"`. Só `/ad` passa a prop (`src/app/ad/page.tsx:28`). O logo é SVG, então não é otimizado. A correção é trivial e segura.
- **Preload do PNG na `/ad`**: confirmado em `src/app/ad/page.tsx:74-80` (`preload`, 962×698). O arquivo tem 465.372 bytes (`public/images/dashboard-devices.png`).
- **`globals.css` com 3.997 linhas**: confere (`wc -l`). Mas ele faz `@import "./shell.css"` (linha 1), `editorial.css` entra pelo `layout.tsx:14`, `home.css` pelo `page.tsx:17`, e `dashboard-preview.css`/`sale-story.css` pelos componentes. Ou seja, o CSS **já está parcialmente dividido**. Falta só o bloco grande.
- **"Instrument Sans já local via next/font"**: é `next/font/google` (`layout.tsx:2,16`). É auto-hospedada no build, mas não é `next/font/local`. A fonte display nova seria o primeiro uso de `local`.
- **"Playwright (já usado no relatório anterior) entra no package.json"**: não há Playwright, `tests/` nem `.github/` (`ls .github` falha). `package.json` só tem vitest. O ambiente CI é do zero.
- **"Segurança: página falta"**: já existe a seção `#seguranca` em `/termos` (`termos/page.tsx:26,262`) e o artigo de ajuda `usuarios-permissoes-seguranca`. A `/seguranca` nova deve reaproveitar esse texto, para não duplicar nem contradizer.
- **"Capas do blog geradas pelo `opengraph-image`"**: só existe `src/app/opengraph-image.tsx`. Não há OG por rota. Isso é trabalho novo, não ajuste.
- **"Tracking via `WhatsAppCta`"**: o evento não nasce no componente. Nasce no listener delegado de `MetaPixel.tsx:21-35` (`a[href^="https://wa.me/"]`). Há `wa.me` direto também em `termos/page.tsx:324`, que o `data-cta` do componente não cobre.
- **LCP/JS "1,69 s / 165,9 KB"**: batem com `REDESIGN-REPORT.md:28,37`. Mas esse LCP foi medido com rastreamento ativo e variância de laboratório; trate 1,8 s como teto de CI, não de projeto.

## Riscos técnicos (ordem de gravidade)
1. **Hero escuro com aurora e fragmentos × LCP.** Hoje o LCP é texto/H1. Se os fragmentos forem elementos do LCP ou o `HeroChaos` esconder o painel até hidratar, o LCP vai para depois da hidratação. *Mitigação:* o servidor entrega o painel final visível; o estado "espalhado" é só `@keyframes` de `transform` (0 JS), então sem JS ou com movimento reduzido o painel já está montado. Aurora: `radial-gradient` estático com `transform` animado numa pseudo-camada (compositor); nunca animar `filter` ou `background-position`. Nenhum fragmento pode ser o elemento de LCP.
2. **`@property` + `conic-gradient` animado (seção 7.5).** Animar `--a`/`--y` **repinta a cada frame na main thread** em 9 colunas. Contradiz a própria regra "anime só transform/opacity" (`docs/pesquisa-recursos.md`, seção C). Em Android intermediário vai travar e pode derrubar INP/TBT. *Mitigação:* pré-renderizar o gradiente numa camada maior e animar `transform: rotate/translate` (compositor), com `will-change` só nas 9 camadas; pausar fora da tela via `animation-timeline`/`content-visibility`; ou usar o vídeo (opção 2). Fallback sem `@property` (Firefox antigo): gradiente estático. Decida por medição de TBT num celular real, não no Lighthouse desktop.
3. **Scroll-driven animations (`animation-timeline: view()/scroll()`).** Chrome/Edge OK; Safari (26+) tem suporte, mas confirme no caniuse e num iPhone real; Firefox continua atrás de flag/parcial. *Mitigação obrigatória:* `@supports (animation-timeline: view())` envolvendo **toda** a animação, estado final como padrão (sem `opacity:0` fora do `@supports`), e fallback de IntersectionObserver já existente em `SaleStoryMotion`. Atenção: o `SaleStoryMotion` desktop já faz scroll-jacking por JS com `--p`; trocar por CSS puro muda o comportamento de `data-step`/`data-phase`, que o CSS de `sale-story.css` usa. Migrar só o "fio" (SVG `stroke-dashoffset` com `view()`) e manter o resto.
4. **CLS de CTA fixo, vídeo e fonte nova.** `StickyCta` com `position: fixed` não gera CLS, mas cobre conteúdo e o foco (WCAG 2.4.11): somar `scroll-padding-bottom` e `padding-bottom` no `body` só no mobile. Vídeo: `aspect-ratio` + `poster` com dimensões fixas. Fonte display: `next/font/local` aceita `adjustFontFallback: "Arial"` (gera `size-adjust`/overrides); sem isso o H1 (o LCP) muda de tamanho no swap. Melhor: `display: "optional"` para a display, ou subset + preload só do peso do H1 (≤25 KB woff2).
5. **Orçamento de +15 KB gz de JS.** O custo-base atual é ~166 KB (React + Next + dois pixels). Cada componente client entra com o seu runtime de props RSC. Estimativa realista: HeroChaos 1 KB (se existir), ProductTour 1,5 KB, Calculator 1,5 KB, PlanPicker+Toggle 2 KB, StickyCta 0,7 KB, tracking 0,5 KB = ~7 KB sem biblioteca. Estoura se entrar motion/anime (+4–8 KB). *Mitigação:* ver decisões abaixo.
6. **Refatoração `@layer` de `globals.css`.** Alto risco: `@layer` inverte a precedência (CSS sem layer vence qualquer layer). Se `home.css`/`editorial.css`/`dashboard-preview.css` ficarem sem layer e o resto entrar em layer, **tudo que antes perdia por ordem passa a vencer**; o inverso também quebra. Não vale em F0 (ver abaixo).
7. **Vídeo.** CSP: não há `media-src`, então cai em `default-src 'self'` (`next.config.ts`), OK para arquivos em `public/`. `upgrade-insecure-requests` também aplica. Autoplay só com `muted playsinline`; Safari com Economia de Energia ignora autoplay (precisa de `poster` decente e botão de play). `preload="none"` + `poster` AVIF/WebP; o poster não deve ser o LCP da home (o LCP deve ser o H1). Vercel: arquivos em `public/` contam como banda; 400 KB × tráfego pago pode custar. Prefira Vercel Blob/CDN com `media-src` explícito se passar de ~1 MB por visita; adicione `Accept-Ranges` (padrão) e cache `immutable` por nome com hash (o `headers()` atual só define cache para `/api`).
8. **Tracking duplicado.** `Contact` dispara no click delegado. Se o `StickyCta`/`data-cta` disparar evento próprio, haverá `Contact` duplicado. *Mitigação:* **um único listener** em `MetaPixel.tsx`; ler `link.dataset.cta` e mandar como `content_category`/parâmetro custom; nada de `onClick` em `WhatsAppCta`. Seção vista: IntersectionObserver único com `data-section`, `trackCustom("SectionView")` (não use evento padrão), `once`, e **não** no OpenAI pixel. Consentimento: o site já dispara PageView sem banner; não amplie eventos sem decidir isso (LGPD).

## Decisões de arquitetura recomendadas
- **Tokens:** alias é o caminho certo, mas na direção inversa para o tweakcn: defina os semânticos (`--background`, `--primary`…) e **repasse os atuais como alias deles** só quando o tema escuro entrar. Na F0, só adicione os semânticos apontando para os atuais (`--background: var(--bg)`). Cuidado: `--font-display` hoje é Instrument Sans (`globals.css:31`); a fonte nova deve ganhar `--font-heading`, não substituir. `colorScheme: "light"` e `themeColor` fixos em `layout.tsx:120-125` precisam de revisão com seções escuras.
- **CSS:** *não* usar `@layer` em F0. Em vez disso, mover blocos de `globals.css` para arquivos por área (como já se faz com `home.css`), **sem** mudar a ordem de importação nem a especificidade; só depois, se valer, envolver tudo em um único `@layer legacy` (menor prioridade) para novos estilos vencerem sem `!important`. Faça regressão visual (Playwright, 1440/390, as ~10 rotas-chave, `maxDiffPixelRatio` baixo) **antes**.
- **Client mínimo:**
  - `BillingToggle`: `input[type=radio]` + `:has(:checked)` no CSS; sem React. Preços ficam ambos no HTML (bom para JSON-LD).
  - `PlanPicker`: `<form>` com radios + `<output>`; resultado por CSS `:has()`, montagem do link do WhatsApp com um JS de ~300 B ou via `href` pré-renderizado por plano.
  - `MessCalculator`: o único que precisa de JS real (3 ranges + `aria-live`), ~1,5 KB.
  - `ProductTour`: abas com radio/`:target` ou `<details name="tour">` (acordeão exclusivo nativo) mantendo teclado nativo; evolução do `ProductAccordion` só para setas, se necessário.
  - `StickyCta`: CSS (`position: fixed`) + 1 observer; esconder perto do rodapé com `animation-timeline` ou 1 IntersectionObserver.
  - `HeroChaos`: CSS puro (keyframes), sem componente client.
  - `MonyChat`, `LoopVideo`, `Icon`, `Reveal`: server.
  - Um único módulo `enhance.ts` carregado por um `<EnhanceClient/>` (observers de seção, sticky e vídeo visível) em vez de vários `useEffect`.
- **Fonte display:** testar o ganho real antes de pagar o custo no LCP. A opção de menor risco é manter Instrument Sans em peso 600/700 com tracking ajustado; a fonte nova só entra se o A/B na `/ad` justificar.
- **Ordem:** a `/ad` primeiro está certa, mas o hero escuro deve ser testado A/B lá antes da home (o plano diz isso na seção 11; reflita na F2).

## Testes e CI (concreto)
- `npm i -D @playwright/test @lhci/cli`; `playwright.config.ts` com `webServer: { command: "npm run build && npm run start", url: "http://localhost:3000" }`, projetos `chromium` desktop (1440) e mobile (390). Scripts: `"test:e2e": "playwright test"`, `"lhci": "lhci autorun"`.
- `lighthouserc.json`: `collect.url` = `/`, `/ad`, `/solucoes/automotivo`, `numberOfRuns: 3`, preset mobile; `assert` com `categories:performance ≥ 0.95`, `largest-contentful-paint ≤ 1800`, `cumulative-layout-shift ≤ 0.05`, `total-byte-weight`. Em CI, **bloquear** `connect.facebook.net` e `bzrcdn.openai.com` (`--blocked-url-patterns`) para estabilidade e medir os terceiros à parte (o relatório já mostra 72 vs 99 conforme o terceiro).
- Teste de JS: ler `.next/static/chunks`, gzip e comparar a um teto no script (o Next 16 não imprime First Load JS).
- `.github/workflows/ci.yml`: `actions/setup-node` (versão do `.nvmrc`), `npm ci`, `npm run check`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `npx lhci autorun`. Cache de `~/.cache/ms-playwright`. Rodar o `lhci` no preview da Vercel só como etapa opcional (flaky); o build local no runner é mais estável.
- Atenção: `vitest` hoje roda tudo; configure `exclude: ["e2e/**"]` para não pegar specs do Playwright.

## Quebra de PRs sugerida
1. **PR0a – Medição:** `data-cta` + leitura no listener único + `SectionView`; logo com `preload`; só isso. Rodar 1–2 semanas para ter base.
2. **PR0b – Rede de segurança:** Playwright + Lighthouse CI + workflow + baseline visual (sem mudança de produto).
3. **PR0c – Tokens e `motion.css`:** só variáveis (sem `@layer`). Fonte display **só** se aprovada.
4. **PR1 – `/ad`:** PNG → WebP/AVIF reduzido (usar `sharp` já no override do `package.json`), form em 2 passos, `StickyCta`. Vídeo em PR separado (depende de produção).
5. **PR2a – Hero escuro CSS-only;** **PR2b – faixa de prova/fechamento.**
6. **PR3a – Calculadora + Mony (server);** **PR3b – Tour;** **PR3c – "fio do caixa" em CSS com fallback.**
7. **PR4 – Planos (toggle + picker + tabela).** Incluir o teste de igualdade do JSON-LD `Offer`.
8. **PR5a – `/seguranca` + sitemap + llms; PR5b – header/footer; PR5c – templates (um por PR).**
9. F6 (vídeo) corre fora do repo do site até haver arquivos finais.

## Itens faltando
- **`/seguranca`:** entrada em `sitemap.ts` (data fixa `2026-07-28` hoje), `public/llms.txt` e `llms-full.txt`, link no rodapé, JSON-LD `WebPage`/`AboutPage`, e revisão jurídica (LGPD, "dados no Brasil" só se verdadeiro).
- **Vídeo:** `VideoObject` no JSON-LD (`src/lib/schema.ts`) com `thumbnailUrl`, `uploadDate`, `duration`; transcrição/legenda `.vtt` (acessibilidade e SEO); controles ou botão pausar (WCAG 2.2.2 para movimento >5 s, mesmo sem som).
- **Redirects:** se rotas mudarem, estender `redirects()` em `next.config.ts` (já há 4). Nenhuma rota nova é prevista além de `/seguranca`, mas confirme que o `/anuncios → /ad` não perde UTM.
- **OG por rota** (hoje só a raiz) e atualização de `llms.txt` quando a home mudar de narrativa.
- **Acessibilidade do tema escuro:** `colorScheme: "light"` e `themeColor` no `viewport`; foco (`--focus` já existe no header escuro, `shell.css:2`) para cada seção escura; contraste do `--verde-vivo` sobre carbono e do `--verde` `#5AB334` (cerca de 2,9:1 sobre branco, falha AA como texto; o plano já prevê `--verde-tinta`).
- **Cache-Control de assets estáticos** de vídeo/fonte (hoje só `/api` tem header de cache).
- **Rollback:** feature flag simples por variável de ambiente para o hero novo, já que o branch `redesign/visual-ordem` é o que está no ar.
