# Plano de implementação — Componentes de dados — Totalizadores

Data: 2026-12-19. Situação: implementado, verificação manual pendente. Registro: [execution-02-totalizadores.md](execution-02-totalizadores.md).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega a faixa de indicadores com rótulo, valor, variação e texto de comparação. Fora: cálculo da variação e estados de carregamento e erro.

**Depende de:** plano 01, só na demonstração.

**Habilita:** telas de indicadores.

Fontes:

- Referência visual: [total-card.png](../../design-refs/components/total-card.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/componentes-dados.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/**" src/components/design-system`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- Reutiliza os tokens `sucesso`, `destructive`, `muted-foreground`, `border` e `rounded-etiqueta`.
- Não há estilo tipográfico para números grandes: o maior é `text-titulo-pagina` (28 px, peso 600).
- O fundo claro da etiqueta de variação não está entre os pares de contraste verificados.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Cor da variação | Direção e avaliação em props separadas: na referência, custo por aquisição em queda é verde e gasto em alta é vermelho | CA-02.01 | Decidido |
| Moldura | O componente não tem fundo, borda externa nem sombra: quem dá a moldura é o `Cartao`, e ele funciona dentro ou fora dele | todos | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/totalizadores.tsx` | Faixa em lista semântica, com divisórias e colunas responsivas |
| `src/components/design-system/totalizador.tsx` | `rotulo`, `valor` já formatado, `variacao` e `comparacao` opcionais |
| `src/components/design-system/etiqueta-variacao.tsx` | Seta por `direcao` (`alta`, `queda`) e cor por `avaliacao` (`favoravel`, `desfavoravel`, `neutra`), com texto para leitor de tela |
| `src/styles/tema.css`, `src/lib/utils.ts` | Estilo `text-indicador`, registrado no `cn` |
| `src/features/design-system/` | `secao-totalizadores.tsx`, dentro e fora do `Cartao`; pares da etiqueta em `pares-contraste.ts`; novo estilo na seção de tipografia |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-02.01 | CD-03 | Dada uma variação em queda e favorável, quando o leitor de tela a lê, então ouve a direção, o valor e a avaliação | `src/components/design-system/totalizador.test.tsx` › "informa direção e avaliação em texto" | Componente |
| CA-02.02 | CD-04 | Dado um totalizador sem variação, quando renderizo, então a etiqueta não aparece | `src/components/design-system/totalizador.test.tsx` › "omite a etiqueta sem variação" | Componente |
| CA-02.03 | CD-05 | Dados cinco totalizadores, quando a tela tem 1280 px, então ficam em uma linha; em 375 px, quebram sem rolagem horizontal | `e2e/componentes-dados.spec.ts` › "reorganiza os totalizadores conforme a largura" | E2E |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Adicionar `text-indicador` ao tema e ao `cn`.
2. Criar a etiqueta e o `Totalizador` (CA-02.01, CA-02.02).
3. Criar a faixa `Totalizadores` e a demonstração (CA-02.03).
4. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
5. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
6. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-02-totalizadores.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
