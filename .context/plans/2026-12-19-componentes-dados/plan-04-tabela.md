# Plano de implementação — Componentes de dados — Tabela

Data: 2026-12-19. Situação: aprovado, execução não iniciada. Registro futuro: `execution-04-tabela.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega a tabela com ordenação local, linha expansível e células livres. Fora: paginação, filtros, seleção de linhas, exportação, ordenação pelo servidor e estados de carregamento e erro.

**Depende de:** plano 01, só na demonstração.

**Habilita:** telas com listagem de dados.

Fontes:

- Referência visual: [table.png](../../design-refs/components/table.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system/tabela` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/componentes-dados.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/tabela/**" src/components/design-system/tabela`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- Reutiliza o `Botao` só de ícone do plano 01 para a ação por linha.
- No tema escuro, `muted` e `card` têm a mesma cor: a linha aberta precisa de token próprio.
- Só há ordenação por uma coluna e expansão: TanStack Table não se justifica.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Ordenação | Local, sem controle externo | CA-04.01 | Decidido |
| Estados | Só o vazio; carregamento e erro ficam fora | CA-04.04 | Decidido |
| Moldura | O componente não tem fundo, borda externa nem sombra: quem dá a moldura é o `Cartao`, e ele funciona dentro ou fora dele | todos | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/tabela/tabela.tsx` | `Tabela<T>`: `colunas`, `linhas`, `chaveLinha`, `detalhe`, `acaoLinha`, `mensagemVazia` e legenda acessível |
| `src/components/design-system/tabela/cabecalho-ordenavel.tsx`, `linha-tabela.tsx` | Botão de ordenação com `aria-sort` e linha com botão de expandir |
| `src/components/design-system/tabela/ordenar-linhas.ts` | Função pura, sem alterar a lista recebida; texto comparado em `pt-BR` |
| `src/components/design-system/etiqueta.tsx`, `src/components/design-system/mini-barras.tsx` | Etiqueta com ícone (canal) e barras pequenas em SVG, com texto alternativo |
| `src/styles/` | Token `linha-destacada`: `--marca-azul-gelo` no claro e `--marca-cinza-escuro` no escuro |
| `src/components/icons/index.ts` | Ícones de ordenação e de expandir linha |
| `src/features/design-system/` | `secao-tabela.tsx`, novo token em `tokens.ts` e seu par de contraste |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-04.01 | CD-10 | Dada uma coluna ordenável, quando clico no cabeçalho, então alterna crescente e decrescente e atualiza `aria-sort` | `src/components/design-system/tabela/tabela.test.tsx` › "ordena pela coluna e informa a direção" e `src/components/design-system/tabela/ordenar-linhas.test.ts` › "ordena números e textos sem alterar a lista" | Componente + Unitário |
| CA-04.02 | CD-11 | Dada uma linha com detalhe, quando a expando por teclado, então o detalhe aparece e `aria-expanded` muda | `src/components/design-system/tabela/tabela.test.tsx` › "expande a linha por teclado" | Componente |
| CA-04.03 | CD-12 | Dada a largura de 375 px, quando a tabela não cabe, então só ela rola na horizontal | `e2e/componentes-dados.spec.ts` › "rola só a tabela em 375 px" | E2E |
| CA-04.04 | CD-13 | Dada uma lista vazia, quando renderizo, então vejo a mensagem recebida | `src/components/design-system/tabela/tabela.test.tsx` › "mostra mensagem sem linhas" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Criar `ordenar-linhas.ts` (CA-04.01).
2. Criar a `Tabela` com cabeçalho ordenável e estado vazio (CA-04.01, CA-04.04).
3. Adicionar o token e a expansão de linha (CA-04.02).
4. Criar `Etiqueta` e `MiniBarras`.
5. Criar a demonstração e o E2E de largura (CA-04.03).
6. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
7. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
8. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-04-tabela.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
