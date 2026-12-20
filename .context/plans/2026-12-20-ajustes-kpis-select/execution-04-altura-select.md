# Execução — Altura máxima do select

Data: 2026-12-20. Plano: [plan-04-altura-select.md](plan-04-altura-select.md). Implementação em `src/components/design-system/campo/campo-selecao.tsx`.

## Funcionalidades entregues

- `CampoSelecao` usa `position="popper"` e `max-h-[min(15rem,var(--radix-select-content-available-height))]`: a lista tem no máximo 240 px, rola e não sai da janela. `ui/select.tsx` não foi alterado.
- `REGISTRY.md` atualizado.

## Decisões

A P-3 (240 px em todos os selects) era proposta do plano; foi adotada ao pedir a execução e registrada como D-38 em `decisoes-aprovadas.md`. Confirmar se o usuário discorda.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system/campo src/features/kpis` | passando |
| `npx playwright test campos.spec.ts relatorio-kpi.spec.ts cadastros-kpi.spec.ts design-system.spec.ts` (contra o dev server já aberto, config temporária) | 3/3 em `campos`; 17 passando no total |
| `npm run lint` / `npm run build` | sem erros |

Falha preexistente, sem relação: `design-system.spec.ts` › "navega pelas seções por teclado" falha também sem a mudança.

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-04.01 | `e2e/campos.spec.ts` › "a lista do select tem altura máxima e rola até a última opção" |
| CA-04.02 | `e2e/campos.spec.ts` › "a lista do select cabe em janela baixa" |

## Commits

Nenhum ainda.

## Pendências

- Testes manuais em DEV ou QA (listas curtas, gaveta de KPI, os dois temas) e `test-report.md` não executados.
- Corrigir a falha preexistente de navegação por teclado em `design-system.spec.ts`.
