# Execução — Evolução do realizado em linha (alternativa A)

Data: 2026-12-20. Sem plano próprio (uma etapa só, como na D-15) e sem `RF-*` (tela sem spec). Implementação em `src/features/kpis/`. Decisão: [D-41](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md).

## Funcionalidades entregues

- O card "Evolução do realizado" troca o `GraficoArea` por uma linha suave sobre a "Zona da meta", com a meta tracejada, o valor do último período numa pílula e dica com período, realizado, meta, % da meta e situação.
- Destaque acima do gráfico: período mais recente, variação sobre o anterior e situação diante da meta, com a polaridade considerada.
- Eixo com marcas redondas (`escalaTendencia`); `percentualAtingimento` foi extraído de `atingimento.ts` e reaproveitado na dica.
- Nenhum componente compartilhado mudou: o gráfico novo é da feature `kpis`. O `GraficoArea` segue em `@/components/design-system/graficos` e na página `/design-system`, mas deixou de ser usado pela aplicação.
- As três alternativas seguem em `/sandbox/evolucao-realizado`, só fora de produção.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/features/sandbox src/features/dashboard src/app` | 37 arquivos, 211 testes passando |
| Cobertura de `src/features/kpis` (arquivos novos e alterados) | linhas 100%, branches ≥ 94%, funções 100%, statements 100% |
| `npx playwright test relatorio-kpi` (servidor de dev já aberto, com configuração temporária fora do repositório) | 10 passando, inclusive a exportação do PNG |
| `npm run lint` e `npm run build` | sem erros |
| Conferência visual (Chromium, dados lançados pela interface) | 1 e 8 períodos, tema claro e escuro, 375 e 1280 px, dica ao passar o mouse |

## Rastreabilidade

| Decisão | Evidência (teste) |
|---|---|
| D-41 destaque, variação e situação | `evolucao-kpi.test.tsx` › "destaca o período mais recente…", "em "Quanto menos, melhor"…", "com um só período…", "sem lançamentos…" |
| D-41 dica | `tooltip-evolucao.test.tsx` |
| D-41 gráfico (meta, zona, pílula, ponto único) | `grafico-tendencia.test.tsx`, `rotulo-ultimo-ponto.test.tsx`; `e2e/relatorio-kpi.spec.ts` › "D-41…" |
| D-41 regras (meta atingida, variação, eixo, atingimento) | `resumo-evolucao.test.ts`, `atingimento.test.ts` |
| D-32 tabela equivalente | `evolucao-kpi.test.tsx` › "a tabela equivalente…"; `relatorio-kpi.test.tsx` e `relatorio-competencia.test.tsx` (casos CA-10) |
| D-40 exportação | `e2e/relatorio-kpi.spec.ts` › "CA-06: exporta o gráfico de evolução como PNG" |

## Commits

Nenhum commit feito.

## Pendências

- Etapa 4 (testes manuais no Chrome, DEV/QA, com login feito pelo usuário) e `test-report.md`: não executadas.
- Verificação visual na impressão e com 24 períodos: não executada.
- Decidir se o `GraficoArea` (sem uso na aplicação) permanece no design system ou sai, e se a sandbox `/sandbox/evolucao-realizado` pode ser removida.
