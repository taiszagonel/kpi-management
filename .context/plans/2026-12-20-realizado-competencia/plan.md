# Plano de implementação — Visualização de um KPI — Realizado por competência

Data: 2026-12-20. Situação: executado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Cada lançamento do realizado passa a ter uma competência (mês/ano), usada no ajuste, no card novo de barras, na evolução e no histórico do relatório `/kpis/:id`. É um plano único porque os quatro itens dependem desse mesmo dado.

**Depende de:** [visualização de um KPI](../2026-12-19-visualizacao-kpi/plan.md), já implementada.

Fora do escopo: backend, meta por mês, editar ou excluir lançamentos e mudança no cálculo da consolidação.

Fontes funcionais: a tela não tem spec nem `RF-*`; os critérios citam o pedido do usuário e as [decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md) (D-08 a D-14).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

Reutilizado:

- `GraficoBarras` (barras horizontais) e `GraficoArea`, de `@/components/design-system/graficos`, com tabela equivalente e mensagem de vazio.
- `CampoSelecao`, `Cartao`, `Botao` e `Tabela`, de `@/components/design-system`.
- Em `src/features/kpis/`: `CampoGrande`, `SeletorSentido`, `calcularAjuste`, `registrarMudanca`, `arredondar`, `useLancamentos` e `formatarValorExato`.

O que falta:

- `Lancamento` só tem a data e hora do registro; não há competência.
- A evolução usa `anterior` e `novo` de cada lançamento. Com ajustes de meses passados, essa sequência não serve: o acumulado precisa ser recalculado em ordem de competência.
- `ParcelaAjuste` fica sem uso com a saída da equação.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| P1. Observação no formulário | D-08: removida; a coluna do histórico permanece | CA-01, CA-07 | Decidido |
| P2. Competências disponíveis | D-09: mês atual e os 23 anteriores | CA-02 | Decidido |
| P3. Edição pelo cadastro | D-10: competência do mês atual | CA-08 | Decidido |
| P4. KPIs em % ou com outra consolidação | D-11: soma direta mantida | CA-01 | Decidido |

Nenhuma pendência aberta.

## 5. Arquitetura e reutilização

| Camada (`src/features/kpis/`) | Entregas |
|---|---|
| `types/lancamento.ts` | Campo `competencia`, no formato `AAAA-MM` |
| `utils/competencia.ts` (novo) | Competência atual, lista das 24 opções, formato `MM/AAAA`, saldo por mês e acumulado por mês, com `arredondar`. Formata a partir do texto, sem converter para data em UTC, para não trocar o mês |
| `utils/lancamentos.ts`, `utils/ajustar-realizado.ts` | Recebem e gravam a competência |
| `schemas/ajuste-schema.ts` | Valor e competência obrigatórios; sai `observacao` |
| `components/ajuste-realizado.tsx` | Sentido, "Realizado do mês" (`CampoGrande`), "Competência" (`CampoSelecao` com `Controller`) e "Registrar ajuste" |
| `components/realizado-mensal-kpi.tsx` (novo) | Card "Realizado por competência", com `GraficoBarras`, em ordem de mês |
| `components/relatorio-kpi.tsx` | Inclui o card novo entre o ajuste e a evolução |
| `components/evolucao-kpi.tsx` | Um ponto por competência, com acumulado e meta |
| `components/historico-kpi.tsx` | Coluna "Competência" depois de "Data e hora" |
| `components/kpis-cadastro.tsx` | Edição do realizado grava a competência atual |
| `components/parcela-ajuste.tsx` | Removido |

Nenhum componente compartilhado é criado ou alterado. Respeitar 100 linhas por arquivo e 30 por função.

## 6. HTTP, rotas e persistência

Sem HTTP e sem rota nova. Os lançamentos continuam em memória e nascem vazios, portanto não há dados antigos a converter.

## 7. Critérios de aceite e testes

Os testes ficam em `src/features/kpis/`, nas subpastas `components/`, `schemas/` e `utils/`, ao lado do arquivo testado.

| CA | Fonte | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido, D-08, D-11 | Dado um valor e uma competência, quando registra com Incrementar ou Decrementar, então o total é somado ou subtraído e o lançamento guarda a competência; o formulário não tem equação nem observação | `ajustar-realizado.test.ts` › "grava o lançamento com a competência"; `relatorio-kpi.test.tsx` › "ajusta o total com o realizado do mês e a competência" | Unitário + Integração |
| CA-02 | D-09 | Dado o formulário, então a competência vem no mês atual e oferece os 23 anteriores, sem futuros, inclusive na virada de ano | `competencia.test.ts` › "lista o mês atual e os 23 anteriores na virada de ano"; `relatorio-kpi.test.tsx` › "seleciona o mês atual" | Unitário + Integração |
| CA-03 | D-03, D-08 | Dado valor vazio, zero, negativo ou texto, ou competência vazia, quando registra, então mostra o erro e nada muda | `ajuste-schema.test.ts` › "rejeita valor inválido" e "exige a competência"; `relatorio-kpi.test.tsx` › "valor inválido mostra o erro e não altera nada" | Unitário + Integração |
| CA-04 | Pedido, D-12 | Dado vários ajustes, então o card mostra uma barra por mês, em ordem, com o saldo (+100 e −20 resultam em 80; aceita decimais e negativo) | `competencia.test.ts` › "soma o saldo de cada mês"; `relatorio-kpi.test.tsx` › "mostra o realizado por competência acima da evolução" | Unitário + Integração |
| CA-05 | D-12 | Dado um KPI sem ajustes, mesmo com realizado inicial, então o card mostra "Nenhum ajuste registrado ainda." | `relatorio-kpi.test.tsx` › "mostra o card de competência vazio sem ajustes" | Integração |
| CA-06 | Pedido, D-13 | Dado um ajuste de mês passado registrado depois, então a evolução segue a ordem de competência, parte de "Início" e termina no realizado atual | `competencia.test.ts` › "acumula em ordem de competência com ajuste retroativo"; `relatorio-kpi.test.tsx` › "a evolução mostra as competências" | Unitário + Integração |
| CA-07 | Pedido, D-14 | Dado o histórico, então mostra "Competência" ao lado de "Data e hora", na ordem de registro | `relatorio-kpi.test.tsx` › "o histórico mostra a competência" | Integração |
| CA-08 | D-10 | Dado o cadastro, quando muda o realizado em "Editar", então o lançamento usa a competência do mês atual | `kpis-cadastro-edicao.test.tsx` › "mudar o realizado gera lançamento na competência atual" | Integração |
| CA-09 | Plano anterior | Dado um ajuste, então o dashboard reflete o novo realizado; a impressão oculta o formulário; não há rolagem horizontal em 375 e 1280 px | `e2e/relatorio-kpi.spec.ts` › casos existentes, com o rótulo novo do campo | E2E |

Ajustes em testes existentes, sem critério novo: chamadas de `registrarMudanca` e `ajustarRealizado` com a competência (`lancamentos.test.ts`, `kpis-cadastro-acoes.test.tsx`), remoção do caso da prévia da equação e contagem da mensagem de vazio, que passa a aparecer também no card novo. Fixar a data nos testes que dependem do mês atual.

`RF-*` do escopo: nenhum (tela sem spec).

## 8. Sequência de implementação

1. Dados: testes e código de `competencia.ts`, tipo `Lancamento`, `registrarMudanca`, `ajustarRealizado` e edição pelo cadastro.
2. Formulário: schema e `AjusteRealizado`; remover `ParcelaAjuste`.
3. Card de barras, evolução por competência e coluna do histórico.
4. E2E e `.context/rules/folder-structure.md` (descrição do relatório).
5. Verificação visual nos dois temas, em 375 px, com 24 meses de barras e na impressão.
6. Testes relacionados, cobertura, lint e build; depois, testes manuais no Chrome (somente DEV ou QA, com login feito pelo usuário), `test-report.md` e `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os critérios validados e as pendências.
