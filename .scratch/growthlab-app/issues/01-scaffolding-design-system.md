Status: completed

# 01 — Scaffolding, design system e estrutura da página

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Configurar o projeto React + Vite com Vitest e Playwright. Implementar o design system completo via CSS custom properties (paleta, fontes, variáveis de Canal). Construir todas as seções estáticas da página sem lógica: Navbar fixa (scroll behavior, drawer mobile), Hero com layout 2 colunas e cards placeholder, seção copy educativa, "Como funciona" (5 passos), "Funcionalidades inteligentes" (8 cards), "Canais e quando indicar" (5 cards), "O que a calculadora analisa" (nuvem de pills) e Footer. Incluir todos os elementos decorativos: post-its, SVGs manuscritos (seta, sublinhado ondulado, estrela, círculo rabiscado), textura de papel via SVG feTurbulence e grid de pontos nas seções alternadas.

## Acceptance criteria

- [ ] `npm run dev` sobe a aplicação sem erros
- [ ] `npm run build` gera build de produção sem erros
- [ ] `npm test` (Vitest) e `npm run test:e2e` (Playwright) executam sem falhas (suites vazias são OK nesta etapa)
- [ ] Todas as CSS custom properties estão definidas em `:root`: paleta completa (`--bg-principal`, `--accent-1`…`--accent-5`, `--accent-dark`) e cores de Canal (`--google-color`, `--meta-color`, `--tiktok-color`, `--linkedin-color`, `--youtube-color`)
- [ ] Fontes Tilt Warp, Bricolage Grotesque e Space Mono carregadas via Google Fonts e aplicadas conforme hierarquia tipográfica
- [ ] Navbar fixa muda de background ao rolar >60px (transição 0.3s)
- [ ] Navbar exibe drawer mobile ao clicar no ícone hambúrguer (abaixo de 768px)
- [ ] Hero renderiza duas colunas no desktop e uma coluna no mobile
- [ ] Cards placeholder do hero (Projeção de Performance e Mix de Mídia) renderizam sem gráfico (serão implementados no issue #06)
- [ ] Todos os 4 post-its decorativos estão posicionados nas seções corretas com rotação alternada
- [ ] Textura de papel e grid de pontos visíveis no background
- [ ] Footer renderiza grid de 4 colunas no desktop e empilha no mobile

## Blocked by

Nenhum — pode iniciar imediatamente.
