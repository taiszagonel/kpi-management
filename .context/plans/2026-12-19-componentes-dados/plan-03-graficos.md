# Plano de implementação — Componentes de dados — Gráficos

Data: 2026-12-19. Situação: implementado, verificação manual pendente. Registro futuro: `execution-03-graficos.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega o gráfico de área em degraus e o de barras horizontais. Fora: outros tipos de gráfico, zoom, exportação e estados de carregamento e erro.

**Depende de:** plano 01, só na demonstração.

**Habilita:** telas de indicadores.

Fontes:

- Referência visual: [charts.png](../../design-refs/components/charts.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system/graficos` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/componentes-dados.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/graficos/**" src/components/design-system/graficos`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- Tokens `grafico-1` a `grafico-5` existem nos dois temas, com ao menos 3:1 sobre o cartão.
- Não há biblioteca de gráficos. `recharts` 3.x aceita React 19.
- O jsdom não mede layout: desenho e tooltip só se verificam no Playwright.
- A página `/design-system` já é carregada sob demanda; o build deve confirmar que o `recharts` não entra no pacote inicial.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Biblioteca | Instalar `recharts`; SVG próprio exigiria refazer escalas, eixos e tooltip | todos | Decidido |
| Estados | Só o vazio; carregamento e erro ficam fora | CA-03.04 | Decidido |
| Cores da referência (roxo e azul) | Usar os tokens da marca nos dois temas | todos | Decidido |
| Moldura | O componente não tem fundo, borda externa nem sombra: quem dá a moldura é o `Cartao`, e ele funciona dentro ou fora dele | todos | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/graficos/grafico-area.tsx` | Séries em degrau com gradiente, eixo X e tooltip |
| `src/components/design-system/graficos/grafico-barras.tsx` | Barras horizontais, ícone ou texto por categoria, barra destacada com hachura e rótulo (ex.: "+24,3%") |
| `src/components/design-system/graficos/legenda-series.tsx` | Caixas de seleção nativas que ligam e desligam séries |
| `src/components/design-system/graficos/tabela-equivalente.tsx` | Tabela só para leitor de tela, com as séries visíveis e os valores formatados |
| `src/components/design-system/graficos/grafico-vazio.tsx` | Mensagem de lista vazia |
| `src/features/design-system/` | `secao-graficos.tsx`, com exemplos em português |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência. Cada gráfico recebe uma função de formatação do valor.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-03.01 | CD-06 | Dadas duas séries, quando desmarco uma na legenda, então ela sai do gráfico e da tabela equivalente | `src/components/design-system/graficos/grafico-area.test.tsx` › "remove a série desmarcada" e `e2e/componentes-dados.spec.ts` › "apaga a área da série desmarcada" | Componente + E2E |
| CA-03.02 | CD-07 | Dado um gráfico, quando aponto um item, então o tooltip mostra o valor formatado | `e2e/componentes-dados.spec.ts` › "mostra o valor formatado no tooltip" | E2E |
| CA-03.03 | CD-08 | Dado um gráfico, quando o leitor de tela o lê, então encontra uma tabela com as categorias e os valores formatados | `src/components/design-system/graficos/grafico-barras.test.tsx` › "oferece os dados em tabela" | Componente |
| CA-03.04 | CD-09 | Dada uma lista vazia, quando renderizo, então vejo a mensagem recebida, sem eixos | `src/components/design-system/graficos/grafico-barras.test.tsx` e `src/components/design-system/graficos/grafico-area.test.tsx` › "mostra mensagem sem dados" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Instalar `recharts`.
2. Criar a tabela equivalente e o estado vazio (CA-03.03, CA-03.04).
3. Criar a legenda e o `GraficoArea` (CA-03.01).
4. Criar o `GraficoBarras`, com destaque e rótulo.
5. Criar a demonstração e os testes E2E (CA-03.01, CA-03.02); animações respeitam `prefers-reduced-motion`.
6. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
7. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
8. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-03-graficos.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
