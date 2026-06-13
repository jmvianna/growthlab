Status: ready-for-agent

# PRD — GrowthLab: Calculadora de Tráfego Pago

## Problem Statement

Empreendedores Digitais brasileiros investem em tráfego pago sem embasamento técnico: escolhem o Orçamento com base no que "parece razoável", não no que o negócio precisa para crescer. Sem saber seu CPA máximo sustentável, a Fase do Funil adequada ao seu estágio ou quais Canais fazem sentido para seu Segmento, tomam decisões que desperdiçam verba ou inviabilizam o retorno.

## Solution

GrowthLab é uma calculadora de tráfego pago que recebe o perfil do negócio do Empreendedor Digital (Segmento, Tipo de Negócio, Ticket Médio, Margem, Orçamento, público, objetivo) e gera um Plano de Mídia personalizado. O Plano inclui o Mix de Mídia (distribuição do Orçamento entre Canais), um Diagnóstico de viabilidade, três Cenários (Conservador, Moderado e Ousado), a Projeção de Aprendizado (3 meses) e a Projeção de Performance (12 meses). A análise é gerada pela API do Groq e calibrada com Benchmarks reais do mercado brasileiro.

## User Stories

### Simulação

1. Como Empreendedor Digital, quero preencher meu Segmento e Tipo de Negócio, para que o sistema entenda o contexto do meu negócio antes de recomendar Canais.
2. Como Empreendedor Digital, quero informar meu Ticket Médio e Margem de Lucro, para que o sistema calcule automaticamente o meu CPA máximo sustentável.
3. Como Empreendedor Digital, quero ver o CPA máximo estimado atualizar em tempo real enquanto preencho o Ticket Médio e a Margem, para que eu entenda o impacto de cada valor antes de submeter.
4. Como Empreendedor Digital, quero informar minha meta de novos Clientes por mês, para que o sistema calcule o investimento mínimo necessário para atingi-la.
5. Como Empreendedor Digital, quero informar o estágio do meu negócio (0–6 meses até 5+ anos), para que as recomendações considerem minha maturidade de mercado.
6. Como Empreendedor Digital, quero informar a faixa etária, gênero e se meu público é B2B ou B2C, para que os Canais recomendados sejam compatíveis com onde meu público está.
7. Como Empreendedor Digital, quero indicar quais criativos tenho disponíveis (vídeo, imagem, copy), para que Canais que exigem vídeo não sejam recomendados sem que eu possa atendê-los.
8. Como Empreendedor Digital, quero indicar o nível de consciência da minha marca, para que a Fase do Funil recomendada seja compatível com o reconhecimento atual do negócio.
9. Como Empreendedor Digital, quero informar se tenho site e Pixel instalado, para que o sistema avise quando a ausência deles limita os Canais disponíveis.
10. Como Empreendedor Digital, quero selecionar meu objetivo principal (vendas, leads, tráfego, branding, remarketing), para que os Canais recomendados sejam alinhados ao que quero alcançar.
11. Como Empreendedor Digital, quero ajustar meu Orçamento com um slider de R$500 a R$100k, para que eu veja orientações dinâmicas sobre quantos Canais consigo trabalhar com aquele valor.
12. Como Empreendedor Digital, quero ativar o modo avançado para informar CAC histórico, LTV estimado, margem percentual e contexto adicional, para que a análise seja ainda mais precisa.
13. Como Empreendedor Digital, quero que o botão "Gerar recomendação" fique desabilitado enquanto campos obrigatórios estiverem vazios, para que eu não submeta uma Simulação incompleta.
14. Como Empreendedor Digital, quero poder limpar todos os campos com um clique, para recomeçar uma Simulação do zero.

### Plano de Mídia

15. Como Empreendedor Digital, quero ver uma tela de carregamento com as etapas da análise enquanto aguardo o Plano de Mídia, para que eu entenda que o processo está acontecendo.
16. Como Empreendedor Digital, quero ver o Diagnóstico de viabilidade (alta, media ou baixa) com justificativa, para que eu saiba honestamente se meu perfil suporta os custos de aquisição do meu Segmento.
17. Como Empreendedor Digital, quero receber o Plano de Mídia completo mesmo quando o Diagnóstico for baixa, para que eu possa avaliar o que seria necessário e tomar minha própria decisão.
18. Como Empreendedor Digital, quero ver o Mix de Mídia com a distribuição percentual e o valor mensal por Canal, para que eu saiba exatamente quanto investir em cada um.
19. Como Empreendedor Digital, quero ver a justificativa estratégica de cada Canal recomendado, para entender por que aquele Canal faz sentido para o meu perfil.
20. Como Empreendedor Digital, quero ver os KPIs projetados (ROI estimado, CPA médio, Conversões estimadas, Alcance estimado), para ter uma noção do retorno esperado.
21. Como Empreendedor Digital, quero ver os três Cenários (Conservador, Moderado e Ousado) com Orçamento, Leads, Clientes e ROI estimados em cada um, para poder escolher o nível de agressividade adequado ao meu momento.
22. Como Empreendedor Digital, quero ver a Projeção de Aprendizado com as fases Aprendizado, Otimização e Escala nos primeiros 3 meses, para entender que os resultados do primeiro mês não são o resultado definitivo.
23. Como Empreendedor Digital, quero ver o Funil de Conversão projetado (Alcance → Cliques → Leads → Vendas) com os números estimados em cada etapa, para entender o volume que preciso atrair para chegar na meta de Clientes.
24. Como Empreendedor Digital, quero ver os próximos passos acionáveis recomendados pela IA, para saber o que fazer após receber o Plano de Mídia.
25. Como Empreendedor Digital, quero ver alertas de risco quando houver fatores que comprometem a campanha, para não iniciar um investimento com problemas conhecidos.
26. Como Empreendedor Digital, quero ver os Benchmarks do meu Segmento (CPM médio, CPC médio, taxa de conversão), para ter referência de mercado para comparar meus resultados futuros.

### Gráficos

27. Como Empreendedor Digital, quero ver a Projeção de Performance como um gráfico de linha no hero já antes de submeter (com dados genéricos), para ter uma prévia animada do que o resultado trará.
28. Como Empreendedor Digital, quero que a Projeção de Performance atualize com os dados reais do meu Plano de Mídia após submeter, para que o gráfico reflita minha realidade.
29. Como Empreendedor Digital, quero ver a distribuição do Orçamento como um gráfico de rosca (donut) no hero, para visualizar o Mix de Mídia de forma imediata.
30. Como Empreendedor Digital, quero ver as barras horizontais do Mix de Mídia animadas com as cores de cada Canal, para identificar rapidamente a proporção de cada um.
31. Como Empreendedor Digital, quero ver o Funil de Conversão como um gráfico de trapézios decrescentes, para visualizar o afunilamento do volume em cada etapa.

### Experiência e usabilidade

32. Como Empreendedor Digital sem conhecimento técnico, quero ver um ícone de informação ao lado de termos como CPA, CAC, LTV, Pixel, Remarketing e Funil, para entender o significado sem precisar pesquisar.
33. Como Empreendedor Digital, quero que o tooltip apareça ao passar o mouse no ícone de informação, sem precisar clicar, para uma experiência fluida.
34. Como Empreendedor Digital, quero que a página seja totalmente responsiva no mobile, para poder usar a calculadora no celular sem perda de funcionalidade.
35. Como Empreendedor Digital, quero que os elementos da página entrem com animação suave ao rolar, para uma experiência visual agradável.

### Histórico e exportação

36. Como Empreendedor Digital, quero que minhas últimas 5 Simulações sejam salvas automaticamente no histórico, para poder revisitar análises anteriores sem refazer o preenchimento.
37. Como Empreendedor Digital, quero poder recarregar uma Simulação salva no histórico, para ajustar e comparar cenários diferentes.
38. Como Empreendedor Digital, quero poder exportar o Plano de Mídia em PDF, para compartilhar com sócios ou parceiros.

### CTA pós-resultado

39. Como Empreendedor Digital, quero ver um CTA claro para conversar com o especialista via WhatsApp após receber o Plano de Mídia, para tirar dúvidas e dar o próximo passo com suporte profissional.

## Implementation Decisions

### Stack
- React + Vite como framework e bundler
- CSS custom properties globais para o design system (definidas em `:root`)
- Canvas API pura para todos os gráficos — sem Chart.js ou D3
- Nenhum gerenciador de estado externo; `useState` e `useReducer` nativos do React

### Groq API
- Endpoint: `POST https://api.groq.com/openai/v1/chat/completions`
- Modelo primário: `gpt-oss-120b`
- Fallback de modelo: `gpt-oss-20b` (quando o primário retornar erro ou timeout)
- Fallback local (quando a API estiver completamente indisponível): lógica hardcoded por perfil (B2B → Google 45% + LinkedIn 35% + Meta 20%; Orçamento < R$1.500 → Meta 65% + Google 35%; público jovem <25 anos → TikTok 35% + Meta 40% + Google 25%; padrão → Meta 40% + Google 35% + TikTok 15% + YouTube 10%)
- A API retorna JSON puro (sem markdown); parsear com `JSON.parse()`
- A chave de API é informada pelo Empreendedor Digital em runtime — nunca hardcoded

### Formulário
- Formulário de tela única dividido em 3 blocos visuais (Sobre o Negócio / Público e Campanha / Orçamento e Objetivos) + Bloco 4 opcional (Modo Avançado)
- Campos obrigatórios: Segmento, Tipo de Negócio, Ticket Médio, Margem de Lucro, Meta de Clientes, Estágio do Negócio, Objetivo Principal, Orçamento
- Cálculos em tempo real: `cpaMaximo = ticketMedio × (margem / 100) × 0.30`; `investimentoMinimo = metaClientes × cpaMaximo`
- Estado do modo avançado persistido em `sessionStorage` (chave: `growthlab_advanced`)
- Histórico de Simulações persistido em `localStorage` (chave: `growthlab_history`, máximo 5 entradas)

### Cenários
Os três Cenários do Plano de Mídia são **Conservador**, **Moderado** e **Ousado** — variam tanto o Orçamento quanto as premissas de performance. O prompt enviado à Groq API deve usar esses nomes (não "realista" ou "otimista" do spec original).

### Gráficos (Canvas API)
- Gráfico de linha (Projeção de Performance): animação via `stroke-dashoffset`; atualiza com dados reais após submissão
- Gráfico de rosca (Mix de Mídia hero): fatias animam de 0° ao ângulo final em stagger
- Barras horizontais (Mix de Mídia resultado): animam `width` de 0 ao percentual em 1.2s
- Funil de Conversão: 4 trapézios decrescentes animam height de cima para baixo

### Design system
Fontes: Tilt Warp (headings), Bricolage Grotesque (corpo/UI), Space Mono (números/KPIs) — via Google Fonts.
Paleta: definida via CSS custom properties no `:root`; cores de Canal como variáveis dedicadas (`--google-color`, `--meta-color`, etc.).

## Testing Decisions

Um bom teste verifica comportamento externo observável — o que o Empreendedor Digital vê ou o que o sistema produz — sem depender de detalhes de implementação interna (nomes de funções, estrutura de componentes, estado interno).

### Cálculos financeiros (Vitest — funções puras)
- `cpaMaximo(ticketMedio, margem)` → valor esperado
- `investimentoMinimo(metaClientes, cpaMaximo)` → valor esperado
- Casos de borda: margem zero, ticket zero, meta zero

### Lógica de formulário (Vitest + React Testing Library)
- Botão "Gerar recomendação" desabilitado quando campos obrigatórios estão vazios
- Botão habilitado quando todos os obrigatórios são preenchidos
- Campo de texto do segmento "Outro" aparece/desaparece corretamente
- Aviso de site ausente aparece/desaparece corretamente
- Bloco 4 (Modo Avançado) revela/oculta ao toglear

### Integração com a API Groq (Vitest + mock de fetch)
- O prompt construído a partir dos inputs contém as seções NEGÓCIO, PÚBLICO, OBJETIVO E ORÇAMENTO
- Quando o modelo primário retorna erro, a chamada é refeita com o modelo fallback
- Quando ambos os modelos falham, o fallback local é ativado e retorna um Plano de Mídia válido
- O JSON retornado pela API é parseado e mapeado corretamente para o estado da UI
- Os Cenários retornados usam os nomes Conservador, Moderado e Ousado

### Fluxo completo (Playwright — E2E)
- Preencher os campos obrigatórios mínimos → submeter → verificar que o Plano de Mídia aparece com Diagnóstico, Mix de Mídia e Cenários visíveis
- Verificar que a Projeção de Performance atualiza após a submissão
- Verificar que a Simulação é salva no histórico e pode ser recarregada

### Fora de testes automatizados
Gráficos Canvas, animações CSS e tooltips — sem prior art e sem valor proporcional ao custo.

## Out of Scope

- Autenticação ou conta de usuário — a calculadora é anônima, sem cadastro
- Backend próprio — toda a lógica roda no cliente; a chave Groq é fornecida pelo Empreendedor Digital
- Persistência em nuvem de Simulações — apenas `localStorage`
- Internacionalização — o produto é exclusivamente em português brasileiro
- Integração com plataformas de anúncio (Google Ads API, Meta API) — o Plano de Mídia é uma recomendação, não uma automação
- Blog, FAQ e Cases mencionados no footer — links presentes no HTML mas páginas sem conteúdo neste escopo

## Further Notes

- Os placeholders `[NOME DO ESPECIALISTA]`, `[NUMERO]` (WhatsApp) e `[TEXTO SOBRE O PROJETO]` (footer) devem ser preenchidos antes do deploy — o PRD não define esses valores, são de responsabilidade do dono do produto.
- O spec original (`growthlab.txt`) usa os termos "plataforma", "anunciante", "realista" e "otimista" — todos substituídos pelo vocabulário canônico definido no `CONTEXT.md`. O spec deve ser tratado como referência de comportamento, não de linguagem.
- Benchmarks citados na copy ("500+ campanhas gerenciadas no Brasil, 2023–2026") são de responsabilidade do especialista que assina o produto — o código não precisa validá-los.
