# Planos de implementação — Ajustes de KPIs e select

Data: 2026-12-20. Sem spec funcional: pedido direto do usuário e [decisoes-aprovadas.md](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md).

## Por que vários planos

São quatro ajustes independentes, cada um entregável e testável sozinho.

## Planos

| Ordem | Plano | Entrega | Depende de | Situação |
|---|---|---|---|---|
| 01 | [plan-01-kpis-fora-de-cadastros.md](plan-01-kpis-fora-de-cadastros.md) | KPIs como item próprio do menu | — | implementado (testes manuais pendentes) |
| 02 | [plan-02-cabecalho-kpi.md](plan-02-cabecalho-kpi.md) | Novo layout do cabeçalho do KPI | — | em elaboração |
| 03 | [plan-03-excluir-ajuste.md](plan-03-excluir-ajuste.md) | Exclusão no histórico de ajustes | — (executar após o 02: mesmo E2E) | em elaboração |
| 04 | [plan-04-altura-select.md](plan-04-altura-select.md) | Altura máxima e rolagem do select | — | em elaboração |

## Cobertura do pedido

| Item do pedido | Plano | Observação |
|---|---|---|
| 1. KPIs fora de Cadastros | 01 | — |
| 2. Cabeçalho do KPI específico | 02 | — |
| 3. Excluir registro do histórico | 03 | — |
| 4 | — | A lista do pedido pula do 3 para o 5; confirmar se faltou um ajuste |
| 5. Altura máxima do select | 04 | — |

## Pendências abertas

| Pendência | Pergunta ao usuário | Planos e critérios bloqueados |
|---|---|---|
| P-2 | Recalcular os ajustes seguintes da competência ao excluir um registro? | 03: CA-03.02, CA-03.03 |
| Coluna "Ações" no PDF | Ocultar na impressão? | 03: CA-03.05 |
| P-3 | Altura máxima de 240 px em todos os selects? | 04: CA-04.01 |
| Item 4 | Faltou algum ajuste no pedido? | — |

As respostas são registradas em `decisoes-aprovadas.md`, a partir da D-36 (a D-35 é a P-1, aprovada).
