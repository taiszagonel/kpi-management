# Execução — Realizado por periodicidade

Data: 2026-12-20.

## Critérios validados (testes automatizados)

- CA-01: `periodo.test.ts` › "período de calendário" e "dentroDoPeriodo".
- CA-02, CA-03, CA-04: `apurar.test.ts` (consolidação do período, novo período em 0, período sem lançamento).
- CA-05: `atingimento.test.ts` (atingimento pelo realizado do período; sem apuração).
- CA-06: `kpi-schema.test.ts` e `kpis-cadastro.test.tsx` (listas fixas, sem "Realizado"); `kpis-cadastro-edicao.test.tsx`.
- CA-07: `ajustar-realizado.test.ts` › "lança na competência" e "quanto menos, melhor".
- CA-08: `relatorio-kpi.test.tsx` › "mostra resumo com o período, e a ficha" e "sem apuração".
- CA-09: `painel-kpis.test.tsx` › "usa só o realizado do período atual".
- CA-10: `evolucao-periodos.test.ts`, `relatorio-competencia.test.tsx` › "um ponto por período".
- CA-11: `router.test.tsx` › "não oferece periodicidades nem métodos de consolidação".
- CA-12: `colecao-em-memoria.test.ts` › "com chave de persistência".

Sem `RF-*` (tela sem spec). Decisões: D-26 a D-34.

## Verificação

- `npx vitest run` nas pastas alteradas (`features`, `lib`, `app`, `testing`, `components`): 240 testes passando.
- Cobertura de `kpis`, `dashboard` e `colecao-em-memoria.ts`: 99,1% statements, 94,7% branches, 98,5% funções, 99,3% linhas.
- `npx tsc -b`, `npm run lint` e `npm run build`: sem erros.

## Telas atualizadas

Dashboard (Realizado / meta com o período no bloco; gráfico de periodicidades pela lista fixa), relatório do KPI (resumo, ajuste com aviso do período, card por competência com "Total lançado", evolução por período, histórico, ficha), cadastro de KPIs (sem "Realizado", listas fixas, ajuda e coluna da meta por período), menu e rotas (Periodicidades e Métodos de consolidação removidos).

## Pendências

- E2E não executados: `e2e/relatorio-kpi.spec.ts` e `e2e/dashboard.spec.ts` ainda citam o KPI "Receita líquida", que já não existe nos dados de exemplo (desatualização anterior a esta entrega).
- Testes manuais no Chrome: não executados (exigem DEV/QA e login feito pelo usuário).
- O `localStorage` guarda os dados só no navegador de quem usa; mudar o formato de um KPI no futuro exige trocar a chave (`fi-kpi:`).

## Commits

Nenhum ainda.
