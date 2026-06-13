Status: completed

# 03 — Formulário completo — Blocos 2, 3 e Modo Avançado

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar os Blocos 2 ("Público e Campanha", campos 7–14) e 3 ("Orçamento e Objetivos", campos 15–20), mais o Bloco 4 opcional (Modo Avançado, campos 21–25). Completar a lógica de submissão: botão "Gerar recomendação" habilitado apenas quando todos os 8 campos obrigatórios estão preenchidos; botão "Limpar campos" reseta o formulário. O estado do Modo Avançado persiste em `sessionStorage` (chave: `growthlab_advanced`).

Campos notáveis:
- Pills de seleção única e múltipla (Gênero, B2B/B2C, Criativos, Consciência de Marca, Pixel, Objetivo, Fase do Funil)
- Toggle Sim/Não para "Tem site?" — quando Não, exibe aviso inline em destaque
- Slider de Orçamento (R$500–R$100k, step R$100) com aviso dinâmico de quantos Canais são viáveis
- Modo Avançado revelado com slide-down ao ativar toggle; estado salvo em sessionStorage

## Acceptance criteria

- [ ] Campos 7–20 renderizam com os componentes corretos (pills, toggle, slider, selects)
- [ ] Pills de seleção única desmarcam a opção anterior ao selecionar nova
- [ ] Pills de Criativos (multi-select): "Nenhum ainda" desmarca os outros; outros desmarcam "Nenhum ainda"
- [ ] Toggle "Tem site?" Não → aviso inline aparece com slide-down; Sim → aviso desaparece
- [ ] Slider de Orçamento exibe valor em tempo real (Space Mono, `--accent-1`); aviso contextual muda conforme faixas (<R$1.500 / R$1.500–R$5.000 / >R$5.000)
- [ ] Bloco 4 (Modo Avançado) aparece/desaparece com slide-down ao toglear; estado persiste em sessionStorage ao recarregar a página
- [ ] Botão "Gerar recomendação" fica desabilitado (opacity 0.5, cursor not-allowed) enquanto qualquer campo obrigatório estiver vazio
- [ ] Botão "Gerar recomendação" habilita quando todos os 8 campos obrigatórios estão preenchidos
- [ ] Botão "Limpar campos" reseta todos os campos e desabilita o botão de submit
- [ ] Teste RTL: botão desabilitado com formulário vazio
- [ ] Teste RTL: botão habilitado após preencher todos os obrigatórios
- [ ] Teste RTL: aviso de site ausente aparece/desaparece corretamente
- [ ] Teste RTL: Bloco 4 revela/oculta ao toglear Modo Avançado

## Blocked by

- `02-formulario-bloco1-calculos.md`
