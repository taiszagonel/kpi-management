# Execução — Excluir registro do histórico

Data: 2026-12-20. Plano: [plan-03-excluir-ajuste.md](plan-03-excluir-ajuste.md). Implementação em `src/features/kpis/utils/lancamentos.ts`, `src/features/kpis/components/historico-kpi.tsx` e `src/components/design-system/tabela/`.

## Funcionalidades entregues

- `excluirLancamento`: remove o ajuste e refaz os seguintes da competência conforme a polaridade (D-36).
- Histórico com coluna "Ações", lixeira com dica "Excluir" e `DialogoConfirmacao` ("Excluir ajuste de MM/AAAA?").
- `Tabela`: coluna "Ações" com `print:hidden` (D-37); `REGISTRY.md` atualizado.

## Decisões

As pendências P-2 e "coluna Ações no PDF" eram propostas do plano; foram adotadas ao pedir a execução e registradas como D-36 e D-37 em `decisoes-aprovadas.md`. Confirmar se o usuário discorda.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/components/design-system/tabela src/features/design-system` | 27 arquivos, 127 testes passando |
| `npx playwright test relatorio-kpi.spec.ts` (contra o dev server já aberto, config temporária) | 7 passando |
| Cobertura de `lancamentos.ts` | 95,8% linhas / 100% funções; só o ramo "id inexistente" sem teste |
| `npm run lint` / `npm run build` | sem erros |

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-03.01 | `historico-kpi.test.tsx` › "pede confirmação e mantém o ajuste ao cancelar" |
| CA-03.02 | `historico-kpi.test.tsx` › "exclui o ajuste e atualiza o realizado" |
| CA-03.03 | `lancamentos.test.ts` › "refaz os ajustes seguintes…" e "preserva o novo valor…" |
| CA-03.04 | `lancamentos.test.ts` › "volta ao período sem lançamento em %s" |
| CA-03.05 | `e2e/relatorio-kpi.spec.ts` › "a impressão oculta a coluna Ações do histórico" |

## Commits

Nenhum ainda.

## Pendências

- Testes manuais em DEV ou QA e `test-report.md` não executados.
- Foco após a exclusão (etapa 5 do plano) não conferido: a lixeira de origem some e o foco volta ao `body`.
- Os testes de `excluirLancamento` foram escritos junto com a implementação, sem ciclo vermelho separado; o teste de UI foi visto falhando antes.
