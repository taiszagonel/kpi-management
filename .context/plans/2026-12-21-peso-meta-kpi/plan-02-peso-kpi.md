# Plano de implementação — KPIs — Peso do KPI

Data: 2026-12-21. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice dos planos no [README.md](README.md) desta pasta.

## 1. Escopo e fontes

Cada KPI ganha o campo "Peso (%)", no cadastro, na edição, na lista e na ficha do relatório. A soma dos pesos dos KPIs que contam não passa de 100%. A ação "Distribuir pesos", em `/kpis`, ajusta todos os pesos de uma vez para fechar 100%.

**Depende de:** plano 01 (KPI sem meta não conta na soma). **Habilita:** plano 03.

Fontes funcionais:

- Pedido do usuário, item (2), no [índice](README.md)
- [Decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md): D-43, D-46, D-47, D-50, D-51

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- Tipo, schema e conversões: `src/features/kpis/types/kpi.ts`, `schemas/kpi-schema.ts` (`criarKpiSchema(codigosExistentes)` já recebe contexto dos outros KPIs, padrão a seguir para a soma), `utils/criar-kpi.ts`, `utils/kpi-para-formulario.ts`.
- Formulário: `components/blocos-formulario.tsx` (bloco Gestão), `gaveta-kpi.tsx`, `kpis-cadastro.tsx` (botão "Novo cadastro" em `CabecalhoPagina.acoes`).
- Lista: `components/colunas-kpi.tsx`. Ficha: `utils/grupos-ficha.ts`.
- Exemplos: `data/kpis-exemplo.ts` (pesos dos KPIs ativos com meta somando 100%) e `src/testing/fabrica-kpi.ts`.
- Persistência: `data/colecao-kpis.ts` (`localStorage`); KPI gravado sem `peso` é lido como 0 (D-43).
- Reutilização: `Gaveta`, `CampoTexto`, `Botao`, `Tabela` de `@/components/design-system`. Nenhum componente compartilhado novo.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Formato do peso | D-43: percentual, 0 a 100, com decimais; vazio vale 0 | CA-02.01 | Decidido |
| KPIs na soma | D-46, D-47: só "Ativo", com meta e peso ≠ 0 | CA-02.03, CA-02.05 | Decidido |
| Soma acima de 100% | D-50: salvar é impedido, com o peso disponível na mensagem | CA-02.03, CA-02.05 | Decidido |
| Fechar 100% | D-51 e aprovação do plano: "Distribuir pesos" em `/kpis` | CA-02.05 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| Tipos e schema | `peso: number` no `Kpi`; `peso` no formulário (texto numérico, 0 a 100). O schema recebe também a soma dos pesos dos outros KPIs que contam e valida a soma quando o KPI editado conta (D-47) |
| Utils | `utils/pesos.ts`: `contaNaMetaFinal(kpi)` (ativo, com meta, peso ≠ 0), `somaPesos(kpis)` e `pesoDisponivel(kpis, idEditado)`; reutilizado no plano 03 |
| Componentes | Campo "Peso (%)" no bloco Gestão; coluna "Peso" na lista; "Peso" na ficha (bloco Gestão); `distribuir-pesos.tsx` (`Gaveta` com uma linha por KPI que conta, `CampoTexto` por peso, total em tempo real e "Salvar" habilitado só com 100%); botão "Distribuir pesos" (secundário) ao lado de "Novo cadastro" |
| Dados | Pesos nos exemplos; leitura do `localStorage` com `peso` ausente vira 0 |

## 6. HTTP, rotas e persistência

Sem HTTP e sem rota nova. Pesos gravados na coleção de KPIs no `localStorage` (D-34).

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-02.01 | Pedido (2), D-43 | Dado o formulário, quando informo o peso, então ele aceita de 0 a 100 com decimais; vazio vale 0; fora da faixa vejo "Peso deve estar entre 0 e 100" | `src/features/kpis/schemas/kpi-schema.test.ts` › "aceita peso de 0 a 100 com decimais" e "recusa peso fora de 0 a 100"; `src/features/kpis/utils/criar-kpi.test.ts` › "converte peso vazio em 0" | Unitário |
| CA-02.02 | Pedido (2) | Dado um KPI com peso, quando cadastro, edito, vejo a lista e abro o relatório, então o peso aparece em "Peso (%)" na edição, na coluna "Peso" e na ficha, formatado em % | `src/features/kpis/components/kpis-cadastro.test.tsx` › "cadastra o KPI com peso e mostra na lista"; `src/features/kpis/components/kpis-cadastro-edicao.test.tsx` › "edita o peso do KPI"; `src/features/kpis/components/relatorio-kpi.test.tsx` › "mostra o peso na ficha" | Integração |
| CA-02.03 | D-47, D-50 | Dado KPIs que contam somando 90%, quando salvo um KPI ativo, com meta, de peso 15, então o salvamento é impedido com "A soma dos pesos passa de 100%. Disponível: 10%" | `src/features/kpis/schemas/kpi-schema.test.ts` › "recusa peso que leva a soma acima de 100%"; `src/features/kpis/components/kpis-cadastro-edicao.test.tsx` › "impede salvar com a soma dos pesos acima de 100%" | Unitário + Integração |
| CA-02.04 | D-46, D-47 | Dado KPI inativo, em stand-by ou sem meta, quando calculo a soma, então seu peso não conta (e salvá-lo não é bloqueado pela soma) | `src/features/kpis/utils/pesos.test.ts` › "soma só os KPIs ativos, com meta e peso diferente de zero" | Unitário |
| CA-02.05 | D-50, D-51 | Dado `/kpis`, quando abro "Distribuir pesos", então vejo os KPIs que contam com seus pesos e o total; "Salvar" só é habilitado com total 100%, e ao salvar os pesos são gravados | `src/features/kpis/components/distribuir-pesos.test.tsx` › "mostra o total e só salva com 100%" e "grava os pesos ao salvar" | Integração |
| CA-02.06 | D-43 | Dado um KPI gravado no `localStorage` antes do peso, quando a aplicação carrega, então ele aparece com peso 0 | `src/features/kpis/utils/pesos.test.ts` › "lê KPI sem peso como peso 0" | Unitário |

## 8. Sequência de implementação

1. `utils/pesos.ts` (CA-02.04, CA-02.06), teste primeiro.
2. Tipo, schema e conversões com peso e soma (CA-02.01, CA-02.03).
3. Campo no formulário, coluna, ficha e exemplos (CA-02.02).
4. Gaveta "Distribuir pesos" e botão em `/kpis` (CA-02.05).

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution-02-peso-kpi.md` preenchido com os critérios validados e pendências.
