# Plano de implementação — Ajustes de KPIs e select — Cabeçalho do KPI específico

Data: 2026-12-20. Situação: implementado; testes manuais pendentes. Registro futuro: `execution-02-cabecalho-kpi.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Reorganiza o cabeçalho do relatório de um KPI: título em 100% da largura e, abaixo, descrição e botões com `justify-between`. Fora: o cabeçalho das demais telas.

**Depende de:** nenhum. Executar antes do 03, que altera o mesmo E2E.

**Habilita:** nenhum outro plano.

Fontes:

- Pedido do usuário em 2026-12-20. Não há spec nem `RF-*`: os critérios citam o item do pedido.
- Regras: [design-system.md](../../rules/design-system.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/layouts` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/relatorio-kpi.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/layouts/**" src/components/layouts`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `src/components/layouts/cabecalho-pagina.tsx` põe título, descrição e ações na mesma linha a partir de `@3xl`. É usado também pelas telas de cadastro, pelo dashboard e pelo design system.
- `src/features/kpis/components/relatorio-kpi.tsx` já passa as ações "Voltar" e "Exportar PDF", ocultas na impressão.
- `e2e/relatorio-kpi.spec.ts` espera "Receita líquida" em `kpi-1`, que hoje é "Dúvidas respondidas": está desatualizado e será corrigido nesta entrega.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Alcance da mudança | Só a tela do KPI específico, como no pedido, por uma opção do componente compartilhado | todos | Decidido pelo pedido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/layouts/cabecalho-pagina.tsx` | Opção `disposicao="empilhada"`; o padrão mantém o layout atual |
| `src/features/kpis/components/relatorio-kpi.tsx` | Usa a disposição empilhada |
| `src/components/REGISTRY.md` e página `/design-system` | Nova opção documentada e demonstrada |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: mudança só visual.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-02.01 | Item 2 | Dado o relatório a 1280 px, quando ele abre, então o título ocupa a largura útil do cabeçalho e, abaixo, a descrição fica à esquerda e os botões à direita | `e2e/relatorio-kpi.spec.ts` › "o título ocupa a largura e a descrição e os botões ficam abaixo" | E2E |
| CA-02.02 | Item 2 | Dado um KPI de nome longo a 375 px, quando o relatório abre, então os botões ficam abaixo da descrição e a página não rola na horizontal | `e2e/relatorio-kpi.spec.ts` › "nome longo não rola na horizontal no celular" | E2E |

O nível é E2E porque o jsdom não calcula layout.

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Corrigir os dados desatualizados de `e2e/relatorio-kpi.spec.ts`.
2. Criar a disposição empilhada e usá-la no relatório (CA-02.01, CA-02.02).
3. Atualizar `REGISTRY.md` e a página `/design-system`.
4. Verificar testes, cobertura, lint, build e o visual nos dois temas, inclusive na impressão.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- Testes manuais em DEV ou QA com a skill `screen-test-scenarios`, registrados em `test-report.md`.
- `execution-02-cabecalho-kpi.md` preenchido com os critérios validados e as pendências.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
