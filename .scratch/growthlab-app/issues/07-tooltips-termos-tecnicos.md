Status: completed

# 07 — Tooltips de termos técnicos

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar o sistema de tooltips CSS-only para termos técnicos de marketing que aparecem ao longo da página. O tooltip aparece ao hover no ícone "i" (círculo pequeno, cor `--accent-3`) posicionado inline ao lado do termo. Implementação via CSS `:hover` + `position: absolute` — sem JavaScript.

Estrutura HTML: `<span class="term-wrap">TERMO <span class="info-icon">i<span class="tooltip-box">EXPLICAÇÃO</span></span></span>`

Estilo do tooltip: fundo `#2A2A2A`, texto branco, 12px, max-width 220px, border-radius 8px, padding 8px 12px, seta apontando para o ícone, animação fade-in, z-index 9999, `pointer-events: none`.

**Termos a cobrir** (com textos de explicação em linguagem simples):
- CPA — "Custo por Ação: quanto você paga por cada clique, lead ou venda gerada pelo anúncio."
- CAC — "Custo de Aquisição de Cliente: quanto custa no total conquistar um novo cliente, somando todos os canais de marketing e vendas."
- LTV — "Lifetime Value: o valor total que um cliente gera para o seu negócio ao longo de todo o relacionamento."
- Pixel — "Código invisível instalado no seu site que registra o comportamento dos visitantes. Essencial para campanhas de remarketing."
- Remarketing — "Mostrar anúncios para pessoas que já visitaram seu site ou interagiram com sua marca, incentivando-as a comprar."
- Base de Remarketing — "O conjunto de pessoas que o Pixel já rastreou e que estão disponíveis para receber seus anúncios."
- Funil de Conversão — "O caminho do desconhecido até a compra: Alcance → Cliques → Leads → Vendas."
- Fase do Funil — "Topo: atrair novos públicos. Meio: engajar quem já te conhece. Fundo: converter em venda."
- Ciclo de Compra — "Quanto tempo seu cliente leva para decidir comprar após conhecer seu produto."
- B2B / B2C — "B2B = você vende para empresas. B2C = você vende direto para o consumidor final."
- CPM — "Custo por Mil Impressões: quanto custa exibir seu anúncio 1.000 vezes."
- CPC — "Custo por Clique: quanto você paga cada vez que alguém clica no seu anúncio."
- ROI — "Retorno sobre Investimento: quanto você lucra para cada R$1 investido em anúncios."

## Acceptance criteria

- [ ] Ícone "i" renderiza inline ao lado de cada termo listado, com cor `--accent-3`
- [ ] Tooltip aparece ao hover no ícone sem nenhum JavaScript
- [ ] Tooltip desaparece ao remover o hover
- [ ] Tooltip não ultrapassa os limites da viewport (ajuste de posição quando próximo às bordas)
- [ ] Tooltip tem `pointer-events: none` (não bloqueia cliques nos elementos abaixo)
- [ ] Animação fade-in funciona no Chrome, Firefox, Safari e Edge (últimas 2 versões)
- [ ] Todos os 13 termos listados têm tooltip aplicado nos locais onde aparecem no formulário e no Plano de Mídia

## Blocked by

- `01-scaffolding-design-system.md` (pode ser feito em paralelo com os issues #02 a #06)
