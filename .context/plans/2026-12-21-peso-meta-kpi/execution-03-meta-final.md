# Execução — KPIs — Meta final no dashboard

Data: 2026-12-21. Plano: [plan-03-meta-final.md](plan-03-meta-final.md). Implementação em `src/features/kpis/` e `src/features/dashboard/`.

## Funcionalidades entregues

- `utils/meta-final.ts`: `calcularMetaFinal(kpis, lancamentos, competencia)`, `META_FINAL_MINIMA` (80) e `USUARIO_POC` ("Taís Zagonel"). Com a soma dos pesos diferente de 100%, devolve `pesos-incompletos` com a soma; senão, `calculada` com resultado, `atingiu` e os itens (KPI, peso, atingimento no ano).
- `hooks/use-meta-final.ts` (`useMetaFinal`), exportado por `@/features/kpis` com `formatarPeso` e os tipos.
- Dashboard: `cartao-meta-final.tsx` e `tabela-meta-final.tsx`, no topo e em toda a largura. Mostram o resultado, a situação ("Meta final atingida" ou "Abaixo de 80%", com ícone) e a tabela (código, KPI, peso, atingimento no ano, contribuição). Com soma ≠ 100%, mostram "Os pesos somam X%. Complete 100% para calcular a meta final." e o link "Distribuir pesos" para `/kpis`.

## Decisões de implementação

- KPI anual usa `apurar` no próprio ano, pois `apurarAno` devolve `null` para ele.
- KPI que conta com meta zero entra com 0%: o peso já está reservado nos 100% e a divisão por zero é inválida. A D-52 não cobre o caso; **confirmar com o usuário**.
- Resultado e contribuições aparecem com até 2 casas decimais.
- Os ícones usados são `IconeAlvo` (atingida) e `IconeQueda` (abaixo); `@/components/icons` não tem ícones de sucesso e alerta, e não alterei o componente compartilhado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/dashboard src/features/kpis/utils/meta-final.test.ts` | 33 testes passando |
| cobertura dos arquivos novos | `meta-final.ts`, `use-meta-final.ts`, `cartao-meta-final.tsx` e `tabela-meta-final.tsx` acima de 80% em linhas, funções, statements e branches (a ramificação "Meta final atingida" do cartão fica coberta só pelo teste do util) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |
| `npx playwright test e2e/dashboard.spec.ts` | **não executado**: a porta 5173 já estava em uso por um servidor que não foi iniciado nesta sessão e `reuseExistingServer` é `false` |

## Rastreabilidade

| Critério | Evidência (teste) |
|---|---|
| CA-03.01 | `painel-kpis.test.tsx` › "CA-03.01: mostra a meta final de Taís Zagonel" |
| CA-03.02 | `meta-final.test.ts` › "pondera o atingimento do ano pelos pesos", "não limita atingimentos acima de 100%", "considera atingida a partir de 80%"; extras: acumulado do ano de KPI não anual, meta zero |
| CA-03.03 | `meta-final.test.ts` › "deixa de fora KPIs que não contam" |
| CA-03.04 | `meta-final.test.ts` › "não calcula com pesos abaixo de 100%"; `painel-kpis.test.tsx` › "CA-03.04: pede para completar os pesos" |
| CA-03.05 | `meta-final.test.ts` › "conta 0% para Quanto menos, melhor sem lançamento no ano" |
| CA-03.06 | `painel-kpis.test.tsx` › "CA-03.06: detalha a meta final por KPI" |

## Commits

Nenhum ainda; o código aguarda o pedido do usuário (skill `conventional-commits`).

## Pendências

- Meta zero na meta final (decisão acima).
- E2E do dashboard (rolagem horizontal e PDF) com o cartão novo.
- Testes manuais no navegador (SDD 4/5) não executados nesta etapa.
