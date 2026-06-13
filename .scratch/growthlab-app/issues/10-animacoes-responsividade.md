Status: completed

# 10 — Animações e responsividade final

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Polimento final da experiência: aplicar `IntersectionObserver` para fade-up em todas as seções e cards, refinar hover nos cards de Canal, e garantir que todos os breakpoints funcionem corretamente end-to-end.

**IntersectionObserver (fade-up):**
Threshold 0.15. Ao entrar na viewport: `opacity` 0→1 + `translateY` 24px→0 em 0.6s `cubic-bezier(0.16,1,0.3,1)`. Filhos de cada card com `animation-delay` incremental de 0.05s. Usar apenas `transform` e `opacity` para não gerar layout thrashing.

**Hover nos cards de Canal:**
`translateY(-4px)` + aumento de `box-shadow`. Nos cards da seção "Canais e quando indicar", `border-color` muda para a variável CSS de cor do Canal.

**Breakpoints:**
- 1280px+: layout completo 2 colunas
- 1024px: colunas ligeiramente reduzidas, gráficos recalculam dimensões
- 768px: coluna única, Plano de Mídia aparece abaixo do formulário
- 480px: padding reduzido, H1 menor via `clamp`, cards do hero empilhados

## Acceptance criteria

- [ ] Todas as seções e cards entram com fade-up ao scrollar pela página
- [ ] Filhos de cards animam com stagger (delay incremental visível)
- [ ] Hover nos cards de Canal muda border-color para a cor do Canal correspondente
- [ ] Em 768px: formulário e Plano de Mídia empilham em coluna única
- [ ] Em 480px: H1 reduz via `clamp` sem overflow de texto
- [ ] Em 480px: cards do hero empilham verticalmente
- [ ] Nenhuma animação usa `width`, `height` ou `top`/`left` — apenas `transform` e `opacity`
- [ ] Gráficos Canvas re-renderizam com dimensões corretas ao redimensionar a janela em qualquer breakpoint
- [ ] Teste E2E (Playwright) em viewport mobile (375px): formulário completo → submissão → Plano de Mídia visível sem elementos cortados

## Blocked by

- `09-cta-whatsapp-export-pdf.md`
