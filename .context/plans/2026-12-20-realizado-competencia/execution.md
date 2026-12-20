# Execução — Realizado por competência

Data: 2026-12-20. Plano: [plan.md](plan.md).

## Critérios validados

CA-01 a CA-09 com teste automatizado. Sem `RF-*` (tela sem spec).

| CA | Teste |
|---|---|
| CA-01 | `ajustar-realizado.test.ts`, `relatorio-kpi.test.tsx`, `relatorio-competencia.test.tsx` |
| CA-02 | `competencia.test.ts`, `relatorio-competencia.test.tsx` |
| CA-03 | `ajuste-schema.test.ts`, `relatorio-kpi.test.tsx` |
| CA-04, CA-05, CA-06, CA-07 | `competencia.test.ts`, `relatorio-competencia.test.tsx` |
| CA-08 | `kpis-cadastro-edicao.test.tsx` |
| CA-09 | `e2e/relatorio-kpi.spec.ts` |

## Verificação

- `npx vitest run src/features/kpis src/features/dashboard src/app`: testes passando; cobertura de `kpis` acima de 99% em linhas e 90% em branches.
- Playwright (`relatorio-kpi`): 4 passando, contra o servidor de dev já em execução (a configuração padrão exige a porta livre, então foi usada uma configuração temporária, removida em seguida).
- `npm run lint` e `npm run build`: sem erros.
- Conferência visual (Chrome, 1280 e 375 px, tema claro): card de barras, evolução, histórico e formulário.

## Decisões de implementação

- `ajustarRealizado` passou a receber um objeto (`quantidade`, `sentido`, `competencia`) e não recebe mais a observação; o lançamento do ajuste grava observação vazia (D-08).
- O formulário mantém a competência escolhida depois de registrar, para lançar vários valores no mesmo mês.
- No card de barras, a competência mais recente fica em destaque (hachura), pois o `GraficoBarras` desenha as demais com opacidade reduzida.
- O E2E "CA-06: o ajuste aparece no dashboard" já falhava antes desta entrega (os KPIs de exemplo nascem com realizado 0 desde o commit `5569a04`); o valor digitado passou de 200000 para 1200000, a meta do KPI.
- `ParcelaAjuste` removido (sem uso).

## Pendências

- Etapa 4 (testes manuais no Chrome, DEV/QA, com login feito pelo usuário), `test-report.md`, e verificação visual no tema escuro, na impressão e com 24 competências: não executadas.
- Nenhum commit feito.

## Alteração visual do card (D-15)

Data: 2026-12-20. Sem plano próprio (uma etapa só) e sem `RF-*` (tela sem spec).

- O `GraficoBarras` deu lugar, neste card, a colunas selecionáveis com eixo Y, linha da média e painel (`grafico-competencias.tsx`, `coluna-competencia.tsx`, `eixo-competencias.tsx`, `painel-competencia.tsx`). O componente compartilhado não mudou.
- Gráfico e painel usam o valor compacto; a dica e o nome acessível de cada coluna e a tabela equivalente trazem o valor exato.
- Testes: `resumo-competencia.test.ts` e casos "D-15" de `relatorio-competencia.test.tsx`.
- Conferência visual (Chromium, dados fictícios): 3, 12 e 24 meses, valores negativos, temas claro e escuro, 375 e 1360 px e mídia de impressão.
- As três variantes comparadas seguem em `/sandbox/realizado-competencia`, só fora de produção.
- Pendência: etapa 4 (testes manuais em DEV/QA, com login feito pelo usuário).
