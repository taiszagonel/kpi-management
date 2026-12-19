# Plano de implementação — Componentes de dados — Cartão

Data: 2026-12-19. Situação: aprovado, execução não iniciada. Registro futuro: `execution-01-cartao.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega o `Cartao`, moldura opcional dos totalizadores, gráficos e tabela, e o botão só de ícone usado nas ações dele. Fora: o que cada ação faz (decisão da tela) e cartão clicável inteiro.

**Depende de:** nenhum.

**Habilita:** planos 02 a 04 (demonstração) e o plano 03 de `2026-12-19-campos-e-sidebar` (botão só de ícone).

Fontes:

- Referência visual: [charts.png](../../design-refs/components/charts.png)
- Referência visual: [table.png](../../design-refs/components/table.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/design-system.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/**" src/components/design-system`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- Reutiliza `Botao`, `cn` e os tokens `bg-card`, `rounded-painel`, `shadow-cartao` e `text-titulo-cartao`.
- `Botao` não tem variante discreta nem tamanho só de ícone.
- `PaginaDesignSystem` está no limite de 30 linhas: a lista de seções sai para um componente próprio antes de receber as novas.
- `src/components/icons/index.ts` só exporta os ícones de tema.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Botão só de ícone | Estender o `Botao` com a variante `fantasma` e o tamanho `icone`, em vez de criar outro componente | CA-01.01 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/cartao.tsx` | `Cartao`: `titulo`, `acoes`, `nivelTitulo` e conteúdo; todos opcionais, menos o conteúdo |
| `src/components/design-system/botao.tsx` | Variante `fantasma` e tamanho `icone`; nesse tamanho, o tipo exige `aria-label` |
| `src/components/icons/index.ts` | `IconeExpandir` e `IconeInsight` |
| `src/features/design-system/` | `secoes-design-system.tsx` (composição das seções), `secao-cartao.tsx` e novas entradas em `secoes.ts`; botões novos em `secao-botoes.tsx` |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01.01 | CD-01 | Dado um cartão com título e ações, quando o leio e uso o teclado, então a região tem o nome do título e cada ação é acionada por Enter | `src/components/design-system/cartao.test.tsx` › "nomeia a região pelo título e aciona as ações por teclado" | Componente |
| CA-01.02 | CD-02 | Dado um cartão sem título nem ações, quando renderizo, então não há cabeçalho, só o conteúdo | `src/components/design-system/cartao.test.tsx` › "não mostra cabeçalho sem título nem ações" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Extrair a lista de seções de `PaginaDesignSystem`, sem mudar comportamento.
2. Estender o `Botao` e exportar os ícones.
3. Criar o `Cartao` (CA-01.01, CA-01.02).
4. Criar a seção de demonstração e incluir as novas seções no teste E2E de navegação por teclado.
5. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
6. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
7. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-01-cartao.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
