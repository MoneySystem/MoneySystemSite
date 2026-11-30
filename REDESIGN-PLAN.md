# Redesign Ordem

## Reconhecimento

- Repositório MoneySystem/MoneySystemSite no commit `252746e`, Next.js 16.2.12, React 19.2 e Turbopack. O build de produção prerenderiza a home e os templates de conteúdo.
- O CSS global sobrepunha os tokens e fixava Helvetica Neue/Arial no H1 da home. Instrument Sans já é servida localmente pelo Next Font como fonte variável.
- A imagem original de 962 × 698 mistura notebook e celular sobrepostos. As capturas de campanha de 02/10/2026 oferecem recortes mais legíveis do painel, DRE, financeiro e app. Revisar nomes, marcas e registros antes de exportar. Onde faltar uma captura correspondente, usar divisórias ou o placeholder solicitado.
- Meta Pixel recebe `PageView` e `Contact` pelo listener delegado em `MetaPixel.tsx`. O SDK OpenAI Ads registra `page_viewed`, com conversões específicas no fluxo próprio de campanhas. Os links da home são âncoras processadas por `createWhatsAppUrl`.
- O relatório do Next 16 não imprime First Load JS. Usar os recursos de script carregados numa navegação fria de produção para comparar as duas versões. Registrar Lighthouse em mobile e as capturas nos mesmos tamanhos para todas as rotas HTML indexadas e para /ad.

## Ordem das mudanças

1. Consolidar paleta, escalas, botões, foco, navegação e rodapé. Corrigir a tipografia do hero.
2. Redesenhar home, preparar recortes reais, acordeão, listas, planos e conversa final. Registrar os assets e as sugestões de texto.
3. Implementar a história da venda em HTML e CSS, com controlador de rolagem pequeno e versão empilhada.
4. Aplicar a direção às páginas internas com os dados e os metadados existentes.
5. Comparar as capturas de produção e testar links, teclado, movimento reduzido, SEO, métricas e rastreamento. Registrar resultados no relatório.
