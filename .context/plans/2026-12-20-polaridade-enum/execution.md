# Execução — Polaridade como lista fixa

Data: 2026-12-20.

## Critérios validados (testes automatizados)

- CA-01: `kpi-schema.test.ts` › "aceita só as duas polaridades".
- CA-02: `kpis-cadastro.test.tsx` › "oferece só as duas polaridades".
- CA-03: `router.test.tsx` › "não oferece a tela de polaridades" e "o endereço de polaridades abre a página não encontrada".

Sem `RF-*` (tela sem spec). Decisão: D-25.

## Verificação

- `npx vitest run` em `kpis`, `dashboard`, `cadastros-auxiliares` e `app`: 158 testes passando.
- `npx tsc -b`, `npm run lint` e `npm run build`: sem erros.

## Pendências

- E2E `e2e/cadastros-kpi.spec.ts`: não executado. A porta 5173 estava ocupada por um servidor de desenvolvimento que não foi iniciado nesta sessão, e o `playwright.config.ts` não reutiliza servidor existente. O spec só escolhe "Quanto mais, melhor", que continua existindo.
- Testes manuais no Chrome: não executados (exigem DEV/QA e login feito pelo usuário).
- Voltar um KPI de "menos" para "mais" com lançamentos parte do primeiro "Valor anterior" (0 em "menos"); regra a definir em outra entrega.

## Commits

Nenhum ainda.
