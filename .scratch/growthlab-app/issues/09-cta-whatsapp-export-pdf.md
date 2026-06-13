Status: completed

# 09 — CTA WhatsApp e export PDF

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar duas funcionalidades pós-Plano de Mídia: a seção de CTA para contato com o especialista via WhatsApp e o export do Plano de Mídia em PDF via `window.print()`.

**Seção CTA WhatsApp** (logo abaixo do Plano de Mídia, sempre visível após resultado):
Layout 2 colunas (60/40) com fundo `--accent-dark`. Coluna esquerda: badge "500+ campanhas gerenciadas", H3 "Quer colocar essa projeção em prática?", parágrafo com `[NOME DO ESPECIALISTA]` como placeholder editável, nota de credibilidade. Coluna direita: avatar circular com iniciais em `--accent-1` (80px), nome e especialidade. Botão WhatsApp (fundo `#25D366`) com link `https://wa.me/[NUMERO]?text=…` — ambos os placeholders devem ser facilmente localizáveis no código para substituição antes do deploy.

**Export PDF:**
Botão "Salvar plano ↓" no header do resultado chama `window.print()`. Uma `@media print` oculta: Navbar, coluna esquerda (formulário), footer, elementos decorativos (post-its, SVGs manuscritos, textura), seção CTA WhatsApp. Imprime apenas o Plano de Mídia com título "GrowthLab — Plano de Mídia · [data atual formatada]".

## Acceptance criteria

- [ ] Seção CTA renderiza logo abaixo do Plano de Mídia após a submissão
- [ ] Botão WhatsApp abre `https://wa.me/[NUMERO]?text=…` em nova aba
- [ ] Os placeholders `[NOME DO ESPECIALISTA]` e `[NUMERO]` estão claramente marcados como constantes no código com comentário de instrução
- [ ] Botão "Salvar plano ↓" chama `window.print()` ao ser clicado
- [ ] `@media print` oculta todos os elementos fora do Plano de Mídia
- [ ] Título impresso inclui data atual formatada em pt-BR
- [ ] Seção CTA é ocultada no print (não deve aparecer no PDF)

## Blocked by

- `05-plano-de-midia.md`
