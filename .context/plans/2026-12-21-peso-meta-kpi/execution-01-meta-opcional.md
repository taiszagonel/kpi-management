# Execução — KPIs — Meta opcional

Data: 2026-12-21. Plano: [plan-01-meta-opcional.md](plan-01-meta-opcional.md). Implementação em `src/features/kpis/` (e um ajuste de tipo em `src/features/dashboard/`).

## Funcionalidades entregues

- A meta do KPI é opcional: `Kpi.meta?: number`; o schema aceita o campo vazio e, preenchido, exige número ("Meta deve ser um número").
- Cadastro e edição: vazio vira `undefined` e volta como vazio na edição; a ajuda do campo "Meta" começa com "Opcional.".
- Lista e ficha mostram "—" na meta.
- Resumo do relatório sem meta mostra só o realizado e o período: sem "de X de meta", atingimento, diferença nem régua.
- Evolução sem meta: sem linha, zona, situação e "Meta" no destaque, na dica e na tabela equivalente.
- Dashboard: o KPI sem meta fica fora dos blocos e da contagem de metas atingidas.

## Decisão de implementação

O KPI sem meta é omitido do atingimento **sem aviso**, e não entra em `metaZero`: o aviso do dashboard diz "com meta zero", e contar o KPI sem meta ali o descreveria errado. O plano dizia "conta junto da meta zero"; o efeito pedido (D-46, fora dos blocos e da contagem) é o mesmo.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/features/dashboard` | 31 arquivos, 176 testes passando |
| `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis src/features/dashboard` | 99,1% linhas / 95,56% branches / 99,18% funções / 99,55% statements (pasta); arquivos alterados acima de 80% |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |

## Rastreabilidade

| Critério | Evidência (teste) |
|---|---|
| CA-01.01 | `kpi-schema.test.ts` › "CA-01.01: aceita a meta vazia" e "recusa meta não numérica"; `criar-kpi.test.ts` › "CA-01.01: cria o KPI sem meta quando o campo está vazio" |
| CA-01.02 | `kpis-cadastro-edicao.test.tsx` › "CA-01.02: edita um KPI sem meta mantendo a meta vazia" |
| CA-01.03 | `kpis-cadastro.test.tsx` › "CA-01.03: mostra — na coluna Meta do KPI sem meta"; `relatorio-kpi.test.tsx` › "CA-01.03: mostra — na meta da ficha do KPI sem meta" |
| CA-01.04 | `relatorio-kpi.test.tsx` › "CA-01.04: resume o KPI sem meta só com o realizado"; `evolucao-kpi.test.tsx` › "CA-01.04: mostra a evolução sem a meta quando o KPI não tem meta" |
| CA-01.05 | `atingimento.test.ts` › "CA-01.05: deixa de fora o KPI sem meta" |

Dois testes existentes mudaram de contagem (12 → 11 campos obrigatórios), pois a meta deixou de ser obrigatória.

## Commits

Nenhum ainda; aguardando pedido do usuário.

## Pendências

Nenhuma. Testes manuais no navegador (SDD 4/5) não executados nesta etapa.
