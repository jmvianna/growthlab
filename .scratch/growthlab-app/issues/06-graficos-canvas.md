Status: completed

# 06 — Gráficos Canvas

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar os 4 gráficos da aplicação usando Canvas API pura (sem Chart.js ou D3). Cada gráfico exibe dados placeholder antes da Simulação ser submetida e reanima com dados reais do Plano de Mídia após.

**Gráfico 1 — Projeção de Performance (linha, hero Card A):**
Curva bezier suave, linha `--accent-1`, preenchimento gradiente vertical. Eixo X: Jan–Dez. Eixo Y: valores R$. Tooltip ao hover: linha tracejada vertical + bolinha + caixa com mês e valor. Animação: `stroke-dashoffset` total → 0 em 1.8s.

**Gráfico 2 — Mix de Mídia (rosca, hero Card B):**
Raio externo 70px, interno 45px, gap 3° entre fatias. Centro: "100%" + "Verba alocada". Legenda à direita. Hover: fatia cresce 8px para fora. Animação: cada fatia de 0° ao ângulo final em stagger 1.2s.

**Gráfico 3 — Mix de Mídia (barras horizontais, resultado):**
Uma barra por Canal com cor da variável CSS do Canal. Altura 32px, border-radius 6px. Label nome à esquerda, % + R$ à direita. Animação: `width` 0 → percentual em 1.2s.

**Gráfico 4 — Funil de Conversão (trapézios, resultado):**
4 trapézios decrescentes com cores `--accent-1` a `--accent-4`. Label de etapa e número estimado dentro de cada trapézio. Chips de Canais responsáveis abaixo de cada etapa. Animação: height 0 → final de cima para baixo com stagger 0.15s.

## Acceptance criteria

- [ ] Gráfico de linha renderiza com dados placeholder ao carregar a página
- [ ] Gráfico de rosca renderiza com dados placeholder ao carregar a página
- [ ] Ambos reaniman com dados reais após o Plano de Mídia ser recebido
- [ ] Tooltip do gráfico de linha aparece ao hover com mês e valor corretos
- [ ] Hover no gráfico de rosca expande a fatia correta em 8px
- [ ] Barras horizontais renderizam com a cor de Canal correspondente (`--google-color`, `--meta-color`, etc.)
- [ ] Funil de Conversão exibe as 4 etapas (Alcance → Cliques → Leads → Vendas) com os números do Plano de Mídia
- [ ] Todas as animações completam sem jank (apenas `transform` e `opacity`, sem layout thrashing)
- [ ] Gráficos re-renderizam corretamente ao redimensionar a janela

## Blocked by

- `05-plano-de-midia.md`
