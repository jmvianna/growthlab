Status: completed

# 02 — Formulário — Bloco 1 e cálculos financeiros em tempo real

## Parent

`.scratch/growthlab-app/PRD.md`

## What to build

Implementar o Bloco 1 do formulário da Simulação ("Sobre o Negócio", campos 1–6) com validação inline e os dois cálculos financeiros em tempo real. O formulário ocupa a coluna esquerda da seção Simulador. Os cálculos devem ser funções puras testáveis isoladamente:

- `cpaMaximo(ticketMedio, margem)` = `ticketMedio × (margem / 100) × 0.30`
- `investimentoMinimo(metaClientes, cpaMaximo)` = `metaClientes × cpaMaximo`

O resultado do cpaMaximo exibe abaixo do campo Ticket Médio em tempo real. O investimentoMinimo exibe abaixo do campo Meta de Clientes em tempo real. Ambos atualizam a cada mudança nos campos relacionados.

Quando o Segmento selecionado for "Outro", um textarea de texto livre aparece abaixo com animação slide-down.

## Acceptance criteria

- [ ] Campos 1–6 renderizam: Segmento (select), Tipo de Negócio (select), Ticket Médio (input numérico com máscara R$), Margem de Lucro (select), Meta de Clientes (input numérico), Estágio do Negócio (select)
- [ ] Ticket Médio formata automaticamente como moeda brasileira ao digitar
- [ ] CPA máximo estimado exibe abaixo do campo Ticket Médio e atualiza em tempo real ao mudar Ticket Médio ou Margem
- [ ] Investimento mínimo estimado exibe abaixo do campo Meta de Clientes e atualiza em tempo real
- [ ] Segmento "Outro" revela textarea com slide-down; outros Segmentos ocultam o textarea
- [ ] Campos obrigatórios do Bloco 1 exibem borda vermelha e mensagem de erro ao perder foco vazios
- [ ] Teste unitário: `cpaMaximo(2000, 40)` → `240`
- [ ] Teste unitário: `cpaMaximo(0, 40)` → `0`
- [ ] Teste unitário: `investimentoMinimo(10, 240)` → `2400`
- [ ] Teste unitário: casos de borda com margem zero e meta zero retornam 0 sem erro

## Blocked by

- `01-scaffolding-design-system.md`
