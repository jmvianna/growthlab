Status: completed

# 08 — Histórico de Simulações

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Salvar automaticamente cada Simulação submetida no `localStorage` (chave: `growthlab_history`, máximo 5 entradas) e expor o histórico via modal acessível pelo ícone de relógio na Navbar. Cada entrada armazena: data/hora, Segmento, Orçamento e Canal principal (maior percentual no Mix de Mídia). O Empreendedor Digital pode recarregar qualquer Simulação salva, que repopula todos os campos do formulário.

Quando o limite de 5 entradas é atingido, a entrada mais antiga é descartada.

## Acceptance criteria

- [ ] Ao receber um Plano de Mídia, a Simulação é salva automaticamente no `localStorage`
- [ ] Salva no máximo 5 entradas; a mais antiga é removida ao ultrapassar o limite
- [ ] Ícone de relógio na Navbar abre modal com lista das Simulações salvas
- [ ] Cada item do histórico exibe: data formatada em pt-BR, Segmento, Orçamento (formatado em R$) e Canal principal
- [ ] Botão "Recarregar" em cada item repopula o formulário com todos os campos da Simulação salva
- [ ] Modal fecha ao clicar fora dele ou no botão de fechar
- [ ] Histórico persiste ao recarregar a página
- [ ] Quando não há Simulações salvas, modal exibe mensagem vazia amigável
- [ ] Verificado no teste E2E do issue #05: Simulação salva no histórico após submissão e recarregável

## Blocked by

- `04-groq-api.md`
