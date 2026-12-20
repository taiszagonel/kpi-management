# Execução — Visualização de um KPI

Data: 2026-12-20. Plano: [plan.md](plan.md).

## Critérios validados

CA-01 a CA-10 com teste automatizado (Vitest e Playwright). Sem `RF-*` (tela sem spec).

| CA | Teste |
|---|---|
| CA-01 | `kpis-cadastro-acoes.test.tsx` |
| CA-02 | `painel-kpis.test.tsx` |
| CA-03, CA-04, CA-05, CA-08 (impressão), CA-09 | `relatorio-kpi.test.tsx`, `ajustar-realizado.test.ts`, `ajuste-schema.test.ts` |
| CA-06, CA-08 (mídia print), CA-10 (rolagem) | `e2e/relatorio-kpi.spec.ts` |
| CA-07 | `kpis-cadastro-edicao.test.tsx`, `kpis-cadastro-acoes.test.tsx`, `lancamentos.test.ts` |
| CA-09, CA-10 (aba) | `src/app/router.test.tsx` |

## Verificação

- `npx vitest run src/features src/app`: 128 testes passando; cobertura de `kpis` e `dashboard` 98% linhas, 92% branches.
- Playwright (`relatorio-kpi`, `dashboard`, `cadastros-kpi`): 7 passando, contra o servidor de dev já em execução (porta 5173).
- `npm run lint` e `npm run build`: sem erros.

## Decisões de implementação

- **P-01 (aberta):** aplicada a recomendação. Os KPIs de exemplo nascem sem lançamentos; sem lançamentos o gráfico mostra "Nenhum ajuste registrado ainda."; depois do primeiro ajuste o gráfico parte do valor anterior a ele. Confirmar com o usuário e registrar em `decisoes-aprovadas.md`.
- Além de `calcularAtingimentos` e `formatarValorKpi`, foram movidos para `kpis` `formatarPercentual` e os tipos `Atingimento`/`ResultadoAtingimento`. Novos: `formatarValorExato` (relatório sem compactar) e `formatarDataHora`.
- "Visualizar" e os cards do dashboard são links (`LinkBotao` na feature, pois o `Botao` não navega). Os testes que renderizam `KpisCadastro` e `PainelKpis` ganharam `MemoryRouter`.
- Impressão: não há troca de tema no app, então não foi forçado tema claro; cores de fundo são mantidas (`print-color-adjust`).

## Revisão visual (2026-12-20)

Sandbox com três variantes de cada cartão (removida): o usuário escolheu Régua (resumo), Equação (ajuste) e Colunas (ficha), aplicadas à tela (decisão D-07). O cartão de resumo agora abre com "Realizado" (sem título "Resumo"), o ajuste usa o seletor de sentido (radios) e "Registrar ajuste", e `DetalheKpi` foi removido por não ter mais uso. Testes de `relatorio-kpi.test.tsx` e o E2E atualizados; cobertura de `kpis` 99% linhas.

## Pendências

- Etapa 4 (testes manuais no Chrome, DEV/QA, com login feito pelo usuário), `test-report.md` e verificação visual em 375 px, nos dois temas e na pré-visualização de impressão: não executadas.
- Nenhum commit feito.
