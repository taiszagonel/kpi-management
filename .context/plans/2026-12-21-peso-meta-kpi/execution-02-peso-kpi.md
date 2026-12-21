# Execução — KPIs — Peso do KPI

Data: 2026-12-21. Plano: [plan-02-peso-kpi.md](plan-02-peso-kpi.md). Implementação em `src/features/kpis/`.

## Funcionalidades entregues

- `Kpi.peso: number` (percentual de 0 a 100, com decimais). Cadastro e edição têm o campo "Peso (%)" no bloco Gestão; vazio vale 0.
- A lista tem a coluna "Peso" e a ficha do relatório mostra "Peso" no bloco Gestão, em %.
- O schema recebe a soma dos pesos dos outros KPIs que contam (`criarKpiSchema(codigos, somaOutros)`) e impede salvar quando a soma passa de 100%: "A soma dos pesos passa de 100%. Disponível: X%". Só vale se o KPI salvo for ativo, com meta e peso diferente de zero.
- `utils/pesos.ts`: `lerPeso` (KPI gravado sem peso vale 0), `aceitaPeso`, `contaNaMetaFinal`, `somaPesos`, `pesoDisponivel`, `lerTextoPeso` e `formatarPeso`; reutilizados no plano 03.
- "Distribuir pesos" em `/kpis` (botão secundário ao lado de "Novo cadastro"): gaveta com um campo por KPI ativo com meta, total em tempo real e "Salvar" habilitado só com total 100%.
- Exemplos com pesos que somam 100% (15, 15, 15, 10, 10, 10, 10, 15).

## Decisões de implementação

- "Distribuir pesos" lista os KPIs ativos com meta, inclusive os de peso 0, senão não haveria como dar peso a um KPI novo. O critério de `contaNaMetaFinal` (peso ≠ 0) só vale para a soma.
- Texto fora de 0 a 100 na gaveta mostra "Peso deve estar entre 0 e 100" e bloqueia "Salvar"; campo vazio vale 0.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/features/dashboard` | 33 arquivos, 193 testes passando |
| `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis` | arquivos novos (`pesos.ts`, `use-pesos-editados.ts`, `campos-pesos.tsx`, `distribuir-pesos.tsx`) e alterados do plano acima de 80% |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |

## Rastreabilidade

| Critério | Evidência (teste) |
|---|---|
| CA-02.01 | `kpi-schema.test.ts` › "aceita peso de 0 a 100 com decimais" e "recusa peso fora de 0 a 100"; `criar-kpi.test.ts` › "converte o peso para número e o peso vazio em 0" |
| CA-02.02 | `kpis-cadastro.test.tsx` › "cadastra o KPI com peso e mostra na lista"; `kpis-cadastro-edicao.test.tsx` › "edita o peso do KPI"; `relatorio-kpi.test.tsx` › "mostra o peso na ficha" |
| CA-02.03 | `kpi-schema.test.ts` › "recusa peso que leva a soma acima de 100%"; `kpis-cadastro-edicao.test.tsx` › "impede salvar com a soma dos pesos acima de 100%"; `pesos.test.ts` › "o peso disponível desconta os outros KPIs que contam" |
| CA-02.04 | `pesos.test.ts` › "soma só os KPIs ativos, com meta e peso diferente de zero"; `kpi-schema.test.ts` › "a soma não bloqueia o KPI que não conta" |
| CA-02.05 | `distribuir-pesos.test.tsx` › mostra KPIs e total, só habilita Salvar com 100%, grava ao salvar; extras: erro de faixa e cancelar descartam |
| CA-02.06 | `pesos.test.ts` › "lê KPI sem peso como peso 0" |

Testes existentes ajustados: a lista de campos do bloco Gestão e a linha da lista passaram a incluir o peso.

## Commits

- `680b242` feat(kpis): adiciona o peso do KPI e a distribuição de pesos
- Documentos: este registro de execução (`docs(kpis)`).

## Pendências

Nenhuma. Testes manuais no navegador (SDD 4/5) não executados nesta etapa.
