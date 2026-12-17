# Revisão CRO do PLANO-MELHORIA.md

## Veredito geral
O plano é tecnicamente excelente e visualmente ambicioso, mas **gasta ~70% do esforço em estética e movimento, e ~30% no que move lead**: oferta, prova, velocidade de resposta e tráfego pago. Para um dono de oficina de 35–60 anos no celular, cético e nativo de WhatsApp, o gargalo é "confio nessa gente e é rápido falar com eles?", não "o hero é bonito?". Reordenar: `/ad` + medição + oferta/prova primeiro; hero escuro, fio do caixa, faixa líquida e vídeos do Remotion depois, e só se os dados pedirem.

## Problemas (ranqueados)

**1. Fases 0 → 1 → 2 estão na ordem errada para receita (§8).**
Por quê: F0 inclui divisão de `globals.css`, tokens e fonte display, que não geram um lead. F2 (hero escuro) vem antes de F4 (prova/planos), mas prova é o freio nº 1 de ERP (o próprio §1 diz).
Mudança: F0 vira "medição + logo `priority` + corrigir o PNG de 465 KB". Refatoração de CSS só quando tocar no bloco. Ver "Reordenação".

**2. Prova social depende do time e está no fim (§5.1 item 7, §10, F4).**
Por quê: sem prova, qualquer hero bonito é "mais um SaaS". O caso hoje é só LunarFilm.
Mudança: transformar o §10 em **pré-requisito da F1**, com dono e prazo. Mínimo viável em 2 semanas: 3 depoimentos de oficina em vídeo vertical de celular (20 s, sem edição), 1 print de WhatsApp autorizado, número real de clientes. Sem isso, o plano de prova fica em "segmentos atendidos", que é fraco.

**3. Há um conflito de mensagem e um risco de alegação enganosa no `/ad` atual.**
- "Atendimento 100% humano / sem robôs" (`ad/page.tsx`, `AdLeadForm.tsx`) contradiz a venda da Mony (§5.1 item 5). Quem lê "sem robôs" e depois vê "IA no WhatsApp" desconfia.
- O bloco "35 anos de mercado" na `/ad` lê como se fosse da MoneySystem, mas é da LunarFilm. É alegação potencialmente enganosa (CDC art. 37).
- "Resposta humana em até 5 minutos" é promessa de SLA. Se o lead chega às 22h e responde às 9h, vira anti-prova.
Mudança: trocar por "Quem atende é gente; a Mony é um recurso do seu sistema, não o suporte". Reescrever o bloco como "LunarFilm: 35 anos de empresa, migrou para o MoneySystem". Medir o tempo real de primeira resposta (§7.6) por 2 semanas; prometer só o que o P75 sustenta e mostrar horário ("Atendemos seg–sex 8h–18h; fora disso respondemos até 9h").

**4. Medição insuficiente e A/B irreal (§2, §7.6, F7).**
Por quê: só há "evento de seção vista" e CTA. Falta o funil real: clique no CTA → conversa iniciada → lead qualificado → reunião → venda. Clique em WhatsApp não é lead. E testes A/B com tráfego de SMB não chegam a significância.
Mudança: ver "Plano de medição" abaixo.

**5. Hero escuro: o risco é real, mas o plano testa tarde (§11, F2→F7).**
Por quê: §11 já reconhece o risco e adia o teste para a `/ad`, mas a F2 implementa o hero escuro na home antes. Fundo escuro com aurora e fragmentos voando em tela média de Android reduz legibilidade ao sol, atrasa o LCP e pode ler como "cripto". Hero com animação "caos → ordem" também empurra o CTA para baixo no celular.
Mudança: manter hero **claro** como controle; criar o escuro como variante na `/ad` com **mesmo H1, mesmo CTA, mesma foto do produto**. Se não ganhar com folga, o escuro fica só no fechamento. Nunca animar o hero no 1º paint em celular; a animação "caos → ordem" começa só após o LCP e é opcional.

**6. Calculadora "custo da bagunça" (§5.1 item 2): alta ideia, execução arriscada.**
Por quê: números inventados pelo visitante geram resultados absurdos ("R$ 14.000 perdidos") e desconfiança; no Meta, copy "você está perdendo dinheiro" pode se enquadrar em atributos pessoais/financeiros. Também é interação a mais antes do CTA.
Mudança: versão leve, sem sliders: 1 pergunta ("Quantas horas por semana você gasta procurando informação ou refazendo contas?"), resultado "≈ X horas por mês. Na reunião mostramos como reduzir", **sem R$ perdidos**, e o CTA já com a resposta na mensagem do WhatsApp. Só na home, nunca no `/ad`.

**7. Quiz "qual plano" (§5.3): cortar da F4, trocar por regra de uma linha.**
Por quê: são 4 planos e o ticket é consultivo (reunião). O quiz adiciona um passo e gera dúvida de preço antes da conversa. Ainda assim, mostrar preço reduz leads fracos.
Mudança: duas linhas simples abaixo dos cards ("Precisa emitir nota? Ouro. Quer a Mony no WhatsApp? Diamante. Distribuidora? Distribuidoras"). Toggle mensal/anual: manter, mas lembrar que a conta "10x" precisa ficar explícita ("2 meses grátis" só se for verdade: R$ 2.900/ano no Ouro vs 12 x 290 = 3.480, ok, diferença R$ 580).

**8. Formulário em 2 passos (§5.2): bom, mas em ordem errada.**
Por quê: nome + WhatsApp já é o lead. Os campos "filiais" e "emite nota" qualificam, não convertem. Pelo código, hoje o lead só vai ao Apps Script no envio final.
Mudança: **enviar o lead no passo 1** (com consentimento LGPD explícito), e o passo 2 vira "ajude-nos a preparar sua demonstração (opcional)" enviando um update. Perde-se o formulário completo, mas ganha-se lead. Mudança no contrato da planilha é pequena (atualizar por `submissionId`); revisar a regra "não mexer no fluxo".

**9. Seção Mony (§5.1 item 5): manter, mas só depois da prova.**
Por quê: diferencial real e narrativa de 2026; porém "só com conversas reais/aprovadas" (corretíssimo) depende do time, e Diamante é R$ 790. Para quem entra por R$ 190–290, é aspiracional.
Mudança: uma faixa curta (não seção inteira) com uma conversa real, depois dos planos. Transformar em seção completa só se ≥ 15% das reuniões perguntarem por ela.

**10. Tour interativo (§5.1 item 4): cortar para a F3 tardia.**
Por quê: alto esforço (vídeos, hotspots, teclado), impacto incerto: dono no celular não vai "explorar abas". O vídeo de 30 s na `/ad` e 3 clipes curtos dão 80% do efeito.
Mudança: o `ProductAccordion` atual + 1 vídeo vertical curto por segmento. Tour interativo só após dados mostrarem que a rolagem até "como funciona" é alta.

**11. Aurora, fio do caixa, faixa líquida, Blender, Manim (§3, §7.5).**
Por quê: sem efeito mensurável em lead; custo de manutenção e de CSS. Cortar da fase principal.

**12. Riscos legais/plataforma (§11).**
- Depoimentos: autorização escrita com uso em anúncio pago (Meta). Citar "resultados" só com número comprovado.
- "Migração gratuita": definir limite (volume, prazo) em letra pequena.
- LGPD: o formulário atual diz "apenas para entrar em contato", mas há Pixel + CAPI enviando telefone com hash. Atualizar o texto e a política, registrar base legal e consentimento (checkbox ou aviso claro) antes do envio.
- Meta: não usar linguagem de atributo pessoal ("você está quebrado/perdendo dinheiro"); vídeos 9:16 com legenda; não prometer ganhos; páginas de destino precisam de política de privacidade acessível (já há `/termos`).
- Página `/seguranca` (§9.1) só com o que o time técnico comprovar (backup, onde estão os dados). Não afirmar "dados no Brasil" ou certificações sem prova.
- Página comparativa com concorrentes: revisão jurídica (já prevista).

## Plano de medição realista
Premissa a confirmar (não tenho o dado): `/ad` ≈ 1.500 visitas/mês e conversão ≈ 8%.
- **Baseline (2 semanas, F0):** visitas, cliques por `data-cta`, envios de formulário, WhatsApp aberto, **primeira resposta (minutos)**, **taxa de reunião agendada**, **taxa de venda por origem**. Um campo `origem` no Apps Script e na mensagem do WhatsApp ("Ref: hero" / "Ref: ad-v2") liga clique a venda.
- **Tamanho de amostra:** para detectar +25% relativo sobre 8% (α 5%, poder 80%) precisa de ≈ 3.000 visitas **por braço**, ou 4 meses de `/ad` nesse nível. Logo: **não rodar A/B clássico de microcopy**. Testar só mudanças grandes (≥ +50%) ou usar antes/depois com tráfego pago controlado (mesma campanha, mesmo orçamento, 2 semanas por versão) e aceitar viés.
- **Testes sequenciais (um por vez), em ordem de ganho esperado:** (1) formulário 1 passo vs 2 passos com envio no passo 1; (2) oferta ("reunião de 20 min" vs "demonstração do seu cenário"); (3) hero claro vs escuro; (4) vídeo vs imagem. Cada um com 2–3 semanas e métrica principal = **reunião agendada**, não clique.
- **Metas do §2:** "+30% CTA" e "+25% conversão" são chute; trocar por "+X% de reuniões agendadas por R$ investido (CPL e CPA de reunião)".

## Ideias novas (maior efeito por esforço)
1. **Landing por segmento/anúncio.** Oficina, estética automotiva, joalheria, gráfica, móveis: clonar `/ad` em `/ad/[segmento]` a partir de `solutions.ts` (H1, 3 benefícios, 1 depoimento, mensagem de WhatsApp). Alinhar com o grupo de anúncios e a palavra-chave. É o maior ganho em CPL.
2. **WhatsApp-first em duas portas:** manter o formulário, mas adicionar botão "Chamar no WhatsApp agora" com mensagem pré-preenchida e `Ref` (quem odeia formulário converte aqui). Medir os dois caminhos.
3. **Prova de velocidade:** "Atendimento agora: aberto" (já no plano) + print real de uma conversa de primeira resposta (anônimo, autorizado).
4. **Oferta/garantia:** hoje é "reunião sem custo". Testar uma oferta concreta: "Em 20 minutos mostramos sua oficina no sistema com seus dados de exemplo", ou "Migração feita por nós, com data combinada"; e política de cancelamento clara (ainda falta, §9.1).
5. **Retargeting:** Pixel + público de visitantes de `/ad` que não enviaram; criativo com depoimento de oficina. Lookalike de leads que viraram clientes (CAPI com evento de venda offline).
6. **Follow-up automático:** 3 mensagens de WhatsApp (lead que não respondeu em 1 h, 1 dia, 3 dias) e lembrete de reunião, reduzem no-show.
7. **Conteúdo SEO existente:** blog (16 posts) e 51 artigos de ajuda são o maior ativo (§1). Colocar CTA contextual agora (barato, 1 componente), antes de qualquer fase visual.
8. **Recursos subusados dos 34:** Checklist Design "Landing" (cético em 3 s; objeções em FAQ: preço, fidelidade, tempo de implantação, "meu contador usa outro sistema?") e "Compare" (MoneySystem vs Bling/Tiny/Omie, boa captura de busca de fundo de funil); Laws of UX (Hick e Tesler já aplicadas). Shotreel/gifenc para clipes curtos de WhatsApp (envio pós-lead) valem mais que vídeos no site.

## Reordenação de fases sugerida
1. **F0 enxuta (1 semana):** medição de funil + `origem` na mensagem, logo `priority`, PNG de 465 KB trocado por AVIF/vídeo curto, tempo real de resposta medido.
2. **F1 `/ad` v2 (2 semanas):** copy corrigida (item 3), prova mínima real, envio no passo 1, botão WhatsApp direto, CTA fixo no celular, retargeting ligado. Testes sequenciais.
3. **F2 Oferta, planos e prova na home:** FAQ de objeções, política de cancelamento, toggle mensal/anual, depoimentos, "quem te atende", CTA nos posts do blog.
4. **F3 `/ad/[segmento]`** para os 2–3 segmentos que mais gastam.
5. **F4 Mony (faixa curta) + calculadora leve + vídeo curto por segmento.**
6. **F5 Visual de marca (hero escuro como teste na `/ad`, fonte, ícones, fechamento) e templates.**
7. **F6 Tour interativo, faixa líquida, Remotion avançado: só com dados.**

## Copy sugerida (pt-BR)
- **H1 `/ad` (atual: "Seu negócio automotivo, do orçamento ao caixa, em ordem."):**
  A: "Sua oficina com orçamento, peças e caixa num só lugar." B: "Saiba, ao fim do dia, quanto sua oficina vendeu, o que falta pagar e o que falta receber." (B é mais concreto e testável.)
- **Subheadline:** "Em 20 minutos, a gente mostra no seu caso como emitir OS e nota, controlar estoque de peças e ver o caixa no celular. Sem compromisso."
- **CTA do formulário:** "Quero falar no WhatsApp" (ou "Receber a demonstração no WhatsApp"). Substitui "Quero ver como funciona" (vago). Microtexto: "Você recebe a primeira mensagem de uma pessoa da equipe; horário de atendimento: seg–sex 8h–18h."
- **Lista de diferenciais:** "Demonstração com o seu tipo de oficina", "Ajudamos a migrar seus clientes, peças e contas", "Falamos com você pelo WhatsApp, sem ligação surpresa".
- **Home H1 (manter):** "Sua empresa não precisa morar na sua cabeça." Subheadline mais concreta: "Vendas, estoque, contas a pagar e receber e nota fiscal num só sistema, que você acompanha pelo celular." CTA primário: "Chamar no WhatsApp" (hoje "Quero minha empresa em ordem" é mais emocional; testar).
- **Planos:** "Ouro, R$ 290/mês: tudo do Prata + nota fiscal. A maioria das oficinas começa aqui." (só se for verdade; senão omitir.) "Diamante, R$ 790/mês: inclui a Mony, assistente no seu WhatsApp."
- **Calculadora:** "Quantas horas por semana vão em procurar informação e refazer conta? A gente mostra como recuperar esse tempo."
- **COPY-SUGESTOES.md:** o item "Veja como o MoneySystem pode organizar a sua rotina" é mais fraco que o atual; prefira "Fale com a gente no WhatsApp e veja o sistema funcionando no seu caso".
