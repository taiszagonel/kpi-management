# Plano de implementação — Ajustes de KPIs e select — Excluir registro do histórico

Data: 2026-12-20. Situação: em elaboração, execução não iniciada. Registro futuro: `execution-03-excluir-ajuste.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Permite excluir um registro do "Histórico de ajustes", com confirmação. Fora: editar um registro, desfazer a exclusão e excluir em lote.

**Depende de:** nenhum. Executar depois do 02, que altera o mesmo E2E.

**Habilita:** nenhum outro plano.

Fontes:

- Pedido do usuário em 2026-12-20. Não há spec nem `RF-*`: os critérios citam o item do pedido.
- [decisoes-aprovadas.md](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md): D-14, D-19, D-26, D-27, D-30 e D-31.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/relatorio-kpi.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `Tabela` já tem `acaoLinha`, que cria a coluna "Ações"; `DialogoConfirmacao`, `Dica`, `Botao` e `IconeExcluir` já existem e são usados em `acoes-linha-kpi.tsx`.
- `colecaoLancamentos` já tem `remover` e `atualizar`, com gravação no `localStorage`.
- O valor de cada competência é a soma das variações (`saldosPorCompetencia`). Em "Quanto menos, melhor", um lançamento substitui o anterior: lançar 5 e corrigir para 4 grava +5 e −1. Excluir só o primeiro deixaria −1.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| P-2 | Ao excluir, recalcular os ajustes seguintes da mesma competência? "Quanto mais, melhor" preserva a variação; "Quanto menos, melhor" preserva o novo valor | CA-03.02, CA-03.03 | Proposto, aguardando confirmação |
| Coluna "Ações" no PDF | Ocultar na impressão, como os demais controles da tela; vale para toda `Tabela` com ações | CA-03.05 | Proposto, aguardando confirmação |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/features/kpis/utils/lancamentos.ts` | `excluirLancamento`: remove o registro e refaz "Valor anterior", "Variação" e "Novo valor" dos seguintes da competência; separar em arquivo próprio se passar do limite |
| `src/features/kpis/components/historico-kpi.tsx` | Coluna "Ações" com a lixeira, dica "Excluir" e `DialogoConfirmacao` |
| `src/components/design-system/tabela/` | Coluna "Ações" com `print:hidden` |
| `src/components/REGISTRY.md` | Comportamento da `Tabela` na impressão |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Sem HTTP nem rota nova. A exclusão é gravada no `localStorage` pela coleção (D-34).

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-03.01 | Item 3 | Dado um ajuste no histórico, quando clico na lixeira, então abre "Excluir ajuste de 12/2026?"; e, ao cancelar, o registro permanece | `src/features/kpis/components/historico-kpi.test.tsx` › "pede confirmação e mantém o ajuste ao cancelar" | Integração |
| CA-03.02 | Item 3, D-27, P-2 | Dada a confirmação aberta, quando confirmo, então a linha sai do histórico e o realizado do resumo é atualizado | `src/features/kpis/components/historico-kpi.test.tsx` › "exclui o ajuste e atualiza o realizado" | Integração — Bloqueado (P-2) |
| CA-03.03 | Item 3, D-19, D-31, P-2 | Dados vários ajustes numa competência, quando excluo o primeiro, o do meio ou o último, então os seguintes são refeitos conforme a polaridade, sem afetar outras competências ou KPIs | `src/features/kpis/utils/lancamentos.test.ts` › "refaz os ajustes seguintes em %s" | Unitário — Bloqueado (P-2) |
| CA-03.04 | Item 3, D-30 | Dado um único ajuste no período, quando o excluo, então o realizado volta a 0 ou, em "Quanto menos, melhor", a "sem apuração" | `src/features/kpis/utils/lancamentos.test.ts` › "volta ao período sem lançamento em %s" | Unitário |
| CA-03.05 | Item 3, D-02 | Dado um histórico com ajustes, quando imprimo o relatório, então a coluna "Ações" não aparece | `e2e/relatorio-kpi.spec.ts` › "a impressão oculta menu e controles" | E2E — Bloqueado (coluna "Ações" no PDF) |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Confirmar as pendências da seção 4 e registrá-las em `decisoes-aprovadas.md`.
2. Criar `excluirLancamento` (CA-03.03, CA-03.04).
3. Adicionar a coluna, a lixeira e a confirmação (CA-03.01, CA-03.02).
4. Ocultar a coluna na impressão (CA-03.05) e atualizar `REGISTRY.md`.
5. Conferir para onde o foco vai após a exclusão, já que a lixeira de origem deixa de existir.
6. Verificar testes, cobertura, lint e build.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- Testes manuais em DEV ou QA com a skill `screen-test-scenarios`, registrados em `test-report.md`.
- `execution-03-excluir-ajuste.md` preenchido com os critérios validados e as pendências.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
