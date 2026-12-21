# Plano de implementação — KPIs — Meta opcional

Data: 2026-12-21. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice dos planos no [README.md](README.md) desta pasta.

## 1. Escopo e fontes

A meta do KPI deixa de ser obrigatória. Sem meta, as telas mostram "—" ou omitem o que depende dela, e o KPI fica fora do atingimento do dashboard.

**Fora:** peso e meta final (planos 02 e 03). **Habilita:** planos 02 e 03.

Fontes funcionais:

- Pedido do usuário, item (1), no [índice](README.md)
- [Decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md): D-46; D-20, D-30, D-39 e D-41 (comportamentos existentes que dependem da meta)

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- Tipo `Kpi.meta: number` em `src/features/kpis/types/kpi.ts`; obrigatório em `schemas/kpi-schema.ts` ("Meta é obrigatória"); convertido em `utils/criar-kpi.ts` e `utils/kpi-para-formulario.ts`.
- Campo no formulário: `components/blocos-formulario.tsx` (`CampoTexto` "Meta" com ajuda da periodicidade).
- Lista: `components/colunas-kpi.tsx` (`formatarMeta`). Ficha: `utils/grupos-ficha.ts` ("Meta por período").
- Relatório: `utils/leitura-kpi.ts` e `components/bloco-realizado.tsx` (texto "de X de meta", régua, diferença); `utils/apurar.ts` (`metaDoAno`, D-39); `components/evolucao-kpi.tsx`, `destaque-evolucao.tsx`, `tooltip-evolucao.tsx`, `grafico-tendencia.tsx` (linha e zona da meta, `StatusMeta`), `utils/resumo-evolucao.ts` (`atingiuMeta`).
- Dashboard: `utils/atingimento.ts` (`calcularAtingimentos` já separa `metaZero`); `dashboard/components/bloco-atingimento.tsx` e `cartao-atingimento.tsx`.
- Persistência: `data/colecao-kpis.ts` (`localStorage`, D-34); KPIs gravados continuam com meta numérica, então seguem válidos.
- Reutilização: nenhum componente novo; o "—" já é usado na D-20.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Meta opcional | Pedido do usuário, item (1) | CA-01.01 a CA-01.05 | Decidido |
| KPI sem meta no dashboard | D-46: fora do atingimento, como a meta zero | CA-01.05 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| Tipos e schema | `meta?: number`; no schema, `meta` aceita vazio e, se preenchida, continua exigindo número |
| Utils | `criar-kpi.ts` (vazio → `undefined`), `kpi-para-formulario.ts` (`undefined` → `''`), `leitura-kpi.ts` (atingimento, diferença e meta nulos sem meta), `apurar.ts` (`metaDoAno` sem meta), `atingimento.ts` (sem meta conta junto da meta zero) |
| Componentes | Ajuda do campo "Meta" indica "Opcional"; lista e ficha com "—"; resumo sem "de X de meta" nem régua; evolução sem linha/zona da meta, sem `StatusMeta` e sem "Meta" no destaque e na dica |

## 6. HTTP, rotas e persistência

Sem HTTP e sem rota nova. `localStorage` inalterado no formato; o campo apenas pode faltar.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01.01 | Pedido (1) | Dado o formulário de cadastro, quando salvo com a meta vazia, então o KPI é criado sem meta; com texto não numérico, vejo "Meta deve ser um número" | `src/features/kpis/schemas/kpi-schema.test.ts` › "aceita a meta vazia" e "recusa meta não numérica"; `src/features/kpis/utils/criar-kpi.test.ts` › "cria o KPI sem meta quando o campo está vazio" | Unitário |
| CA-01.02 | Pedido (1) | Dado um KPI sem meta, quando abro "Editar", então o campo "Meta" vem vazio e, ao salvar sem mudança, o KPI continua sem meta | `src/features/kpis/components/kpis-cadastro-edicao.test.tsx` › "edita um KPI sem meta mantendo a meta vazia" | Integração |
| CA-01.03 | Pedido (1) | Dado um KPI sem meta, quando vejo a lista de KPIs e a ficha do relatório, então a meta aparece como "—" | `src/features/kpis/components/kpis-cadastro.test.tsx` › "mostra — na coluna Meta do KPI sem meta"; `src/features/kpis/components/relatorio-kpi.test.tsx` › "mostra — na meta da ficha do KPI sem meta" | Integração |
| CA-01.04 | Pedido (1), D-39, D-41 | Dado um KPI sem meta com lançamentos, quando abro o relatório, então o resumo mostra o realizado sem atingimento nem régua, e a evolução mostra a linha do realizado sem meta, zona da meta nem situação | `src/features/kpis/components/relatorio-kpi.test.tsx` › "resume o KPI sem meta só com o realizado"; `src/features/kpis/components/evolucao-kpi.test.tsx` › "mostra a evolução sem a meta quando o KPI não tem meta" | Integração |
| CA-01.05 | D-46 | Dado um KPI ativo sem meta, quando abro o dashboard, então ele não entra nos blocos de "Realizado / meta" nem na contagem de metas atingidas | `src/features/kpis/utils/atingimento.test.ts` › "deixa de fora o KPI sem meta" | Unitário |

## 8. Sequência de implementação

1. Schema e conversões (CA-01.01), teste primeiro.
2. Tipo `meta?: number` e correção dos erros de tipo apontados por `tsc` em `leitura-kpi.ts`, `apurar.ts`, `atingimento.ts`, `resumo-evolucao.ts` (CA-01.05).
3. Lista, ficha e edição (CA-01.02, CA-01.03).
4. Resumo e evolução do relatório (CA-01.04).
5. Ajuda do campo "Meta" com "Opcional".

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution-01-meta-opcional.md` preenchido com os critérios validados e pendências.
