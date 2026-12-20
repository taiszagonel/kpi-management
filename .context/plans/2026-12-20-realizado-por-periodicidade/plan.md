# Plano de implementação — Realizado por periodicidade

Data: 2026-12-20. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

A meta passa a valer para o período da periodicidade do KPI e o realizado é calculado pelos lançamentos do período atual. Telas afetadas: dashboard (Realizado / meta e gráfico de periodicidades), relatório do KPI (resumo, ajuste, competência, evolução, histórico, ficha), cadastro de KPIs, menu e rotas de cadastros auxiliares. Sem spec nem `RF-*`: fontes são as [D-26 a D-34](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md).

Fora do escopo: backend, componentes compartilhados.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/cadastros-kpi.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Arquitetura

| Camada | Entrega |
|---|---|
| `kpis/types`, `kpis/utils/periodo.ts`, `kpis/utils/apurar.ts` | Listas fixas, período de calendário e realizado consolidado do período (`KpiApurado`) |
| `kpis/hooks` | `useKpisApurados` e `useKpiApurado`, reativos aos lançamentos |
| `kpis/utils`, `kpis/components`, `dashboard` | Telas passam a ler o realizado apurado |
| `cadastros-auxiliares`, `app`, `config`, `components/layouts` | Remoção das telas de periodicidades e métodos de consolidação |
| `lib/colecao-em-memoria.ts` | Persistência opcional no `localStorage` |

## 4. Critérios de aceite e testes

| CA | Fonte | Critério | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | D-26 | Dada a competência, o período é o mês, trimestre, semestre ou ano de calendário que a contém | `periodo.test.ts` › "período de calendário" | Unitário |
| CA-02 | D-26, D-27 | Só os lançamentos do período entram no realizado, consolidados por Soma, Média ou Último valor | `apurar.test.ts` › "consolida o período" | Unitário |
| CA-03 | D-26 | Ao virar o período, o realizado volta a 0 | `apurar.test.ts` › "novo período começa em 0" | Unitário |
| CA-04 | D-30 | Sem lançamento no período: 0 em "mais" e sem apuração em "menos" | `apurar.test.ts` › "período sem lançamento" | Unitário |
| CA-05 | D-26, D-30 | O atingimento usa o realizado do período | `atingimento.test.ts` › "usa o realizado do período" | Unitário |
| CA-06 | D-28, D-29 | O formulário não tem "Realizado" e oferece só as listas fixas | `kpis-cadastro.test.tsx` › "oferece as listas fixas" | Integração |
| CA-07 | D-31 | O ajuste soma ou substitui o valor da competência e registra anterior e novo da competência | `ajustar-realizado.test.ts` › "lança na competência" | Unitário |
| CA-08 | D-26, D-31 | Relatório: resumo e ajuste mostram o período e o realizado dele | `relatorio-kpi.test.tsx` › "mostra o período" | Integração |
| CA-09 | D-26 | Dashboard: "Realizado / meta" usa o realizado do período | `painel-kpis.test.tsx` › "usa o período" | Integração |
| CA-10 | D-32 | Evolução com um ponto por período, sem acumular | `relatorio-competencia.test.tsx` › "evolução por período" | Integração |
| CA-11 | D-28 | O menu não oferece as duas telas e as rotas abrem a página não encontrada | `router.test.tsx` › "não oferece periodicidades nem métodos" | Integração |
| CA-12 | D-34 | A coleção persiste no `localStorage` e ignora conteúdo inválido | `colecao-em-memoria.test.ts` › "persiste" | Unitário |

## 5. Sequência

1. Testes e código de `periodo` e `apurar`; 2. tipos, hooks e telas; 3. remoção das telas auxiliares; 4. persistência; 5. lint, tipos, build e testes afetados.
