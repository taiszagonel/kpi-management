# Execução — Realizado acumulado do ano

Data: 2026-12-20. Decisão: D-39 (premissas do plano adotadas: meta anual de "Soma" = meta do período × períodos do ano).

## Critérios validados

- CA-01: `periodo.test.ts` › "periodosPorAno".
- CA-02, CA-03: `apurar.test.ts` › "apurarAno" (ano vigente, meta anual, Média/Último valor, ano sem lançamento, KPI anual sem acumulado).
- CA-04: `relatorio-kpi.test.tsx` › "mostra o período e o acumulado do ano lado a lado" e "KPI anual mostra um bloco só".

## Verificação

- `npx vitest run src/features src/app src/lib src/components`: 298 testes passando.
- Cobertura de `src/features/kpis`: 99,1% statements, 94,4% branches, 99,1% funções, 99,5% linhas.
- `npm run lint` e `npm run build`: sem erros.

## Pendências

- Testes manuais no Chrome e conferência visual do card em telas largas e estreitas: não executados (exigem DEV/QA e login feito pelo usuário).
- Meta anual de "Média" e "Último valor" é a do período (premissa a confirmar com o negócio).

## Commits

Nenhum ainda.
