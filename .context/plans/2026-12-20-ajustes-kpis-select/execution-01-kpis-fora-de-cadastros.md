# Execução — KPIs fora de Cadastros

Data: 2026-12-20. Plano: [plan-01-kpis-fora-de-cadastros.md](plan-01-kpis-fora-de-cadastros.md). Implementação em `src/components/layouts/nav-config.tsx`, `src/config/paths.ts`, `src/app/rotas-publicas.tsx` e `src/features/kpis/components/kpis-cadastro.tsx`.

## Funcionalidades entregues

- "KPIs" é item próprio do menu, entre Dashboard e Cadastros; Cadastros fica com Unidades e Categorias.
- A listagem fica em `/kpis`; `/cadastros/kpis` redireciona para ela (`Navigate replace`).
- A seção do cabeçalho da tela é "Acompanhamento".
- P-1 aprovada em 2026-12-20 e registrada como D-35.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/app src/features/kpis src/components/layouts` | 26 arquivos, 147 testes passando |
| `npx playwright test` (cadastros-kpi, cabecalho-pagina, ajustes-visuais, barra-lateral) | 12 passando (servidor de dev já ativo reaproveitado) |
| `npm run lint` | sem erros |
| `npm run build` | ok |

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-01.01 | `src/app/router.test.tsx` › "CA-01.01: mostra KPIs no menu, fora do grupo Cadastros" |
| CA-01.02 | `src/app/kpis-rota.test.tsx` › "/kpis mostra o cabeçalho e a listagem de KPIs" e "o endereço antigo leva a /kpis" |
| CA-01.03 | `src/app/router.test.tsx` › "mostra em %s (%s) a descrição e a seção no cabeçalho" |

## Commits

Nenhum: o commit só sai quando o usuário pedir.

## Pendências e homologação externa

- Testes manuais em DEV ou QA (`screen-test-scenarios`) e `test-report.md` não executados.
- Cobertura numérica dos arquivos alterados não medida separadamente; os critérios são cobertos pelos testes acima.
