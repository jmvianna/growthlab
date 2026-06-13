Status: completed

# 05 — Plano de Mídia — resultado completo

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar a coluna direita do Simulador: estado inicial (placeholder SVG com "Seu plano de mídia aparece aqui") e estado pós-submissão com todos os blocos do Plano de Mídia. Os blocos aparecem em sequência com animação fadeUp escalonada (stagger 0.1s).

**Blocos do Plano de Mídia:**
- **Diagnóstico**: badge de viabilidade (`alta` / `media` / `baixa`) com cor correspondente e justificativa em 2 frases
- **Mix de Mídia**: uma linha por Canal com emoji, nome, barra horizontal com cor do Canal, percentual e valor mensal em R$; linha de total
- **Análise estratégica**: texto gerado pela IA com badge "Gerado por IA"
- **KPIs projetados**: grid 2×2 com ROI estimado, CPA médio, Conversões estimadas, Alcance estimado — contador animado de 0 ao valor final em 1.5s
- **3 Cenários** (Conservador / Moderado / Ousado): cards com Orçamento, Leads, Clientes e ROI
- **Projeção de Aprendizado**: cards das fases Aprendizado, Otimização e Escala com Leads, CPA e nota
- **Funil de Conversão**: 4 etapas (Alcance → Cliques → Leads → Vendas) com números e Canais responsáveis
- **Próximos passos**: lista numerada com 4–5 itens
- **Alertas**: cards com borda colorida (0–3 itens; omitir seção se array vazio)
- **Benchmarks do Segmento**: CPM médio, CPC médio, taxa de conversão
- Botão "Salvar plano ↓" no header do resultado

## Acceptance criteria

- [ ] Antes de qualquer Simulação submetida: placeholder SVG renderiza na coluna direita
- [ ] Após submissão: todos os blocos do Plano de Mídia renderizam com dados da API
- [ ] Diagnóstico exibe badge colorido correto para cada nível de viabilidade
- [ ] Mix de Mídia exibe Canais ordenados do maior para o menor percentual
- [ ] KPIs animam o contador de 0 ao valor final ao entrar no viewport
- [ ] Cenários exibem os nomes Conservador, Moderado e Ousado (não Realista/Otimista)
- [ ] Bloco de alertas não renderiza quando o array de alertas estiver vazio
- [ ] Teste E2E (Playwright): preencher campos obrigatórios → submeter (com mock da API) → Plano de Mídia aparece com Diagnóstico, Mix de Mídia e 3 Cenários visíveis
- [ ] Teste E2E: Projeção de Performance no hero atualiza após submissão

## Blocked by

- `04-groq-api.md`
