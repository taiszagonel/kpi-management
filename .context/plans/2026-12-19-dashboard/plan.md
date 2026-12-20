# Plano de implementação — Dashboard

Data: 2026-12-19. Situação: implementado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Entrega a tela de acompanhamento dos KPIs cadastrados, na rota `/`, com o cabeçalho padrão da aplicação e três gráficos: KPIs por categoria (pizza), KPIs por periodicidade e realizado / meta (barras, dos mais próximos da meta aos menos próximos). Só KPIs com status "Ativo" entram.

Fora do escopo: filtros, histórico de apurações, exportação e backend (dados em memória, como nos cadastros).

Fontes funcionais: não há spec em `.context/functional-requirements/`. A fonte é o pedido do usuário e as decisões da seção 4, e não há `RF-*`: os critérios (`CA-*`) citam o pedido ou a decisão.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/dashboard` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/dashboard/**" src/features/dashboard`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

Reutilizado:

- `CabecalhoPagina` e `ConteudoPagina sobreposto` (`@/components/layouts`), `Cartao` e `Totalizador` (`@/components/design-system`).
- `GraficoBarras` (`@/components/design-system/graficos`), com tabela equivalente e `prefers-reduced-motion`.
- `colecaoKpis` e `useColecaoEmMemoria` (`src/lib`) como fonte de dados; `Kpi`, `STATUS_KPI` e o formulário em `src/features/kpis/`.
- Tokens `grafico-1` a `grafico-5`, ícones só por `@/components/icons`, `TituloPagina` e o item "Dashboard" que já existe no menu (nenhum item novo).

O que falta:

- **Realizado:** `Kpi` só tem `meta`.
- **Gráfico de pizza:** o design system só tem área e barras.
- **`GraficoBarras`:** não tem linha de referência, eixo só com inteiros nem rótulo mais largo (corta em 80 px).
- **Cores e ícones por categoria:** os cinco tokens `grafico-*` não bastam para o par cor + ícone.
- **Exemplos:** os dois KPIs ativos de hoje são ambos da categoria "Resultado".
- **Rota `/`:** `InicioRoute` é um texto provisório e o `recharts` não pode entrar no pacote inicial.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Valor realizado não existe no cadastro | Campo obrigatório no bloco Medição, com valor inicial 0, também na visualização | CA-06 | Decidido |
| Critério de "mais próximo da meta" | Realizado ÷ meta em %, ordenado pela distância até 100%, para cima ou para baixo | CA-05 | Decidido |
| KPI "Quanto menos, melhor" | Mesma conta, com a polaridade mostrada junto do KPI | CA-05 | Decidido |
| KPI sem como calcular o atingimento | Só meta zero fica fora das barras, com o aviso "N KPIs ativos com meta zero"; realizado zero aparece como 0% | CA-05 | Decidido |
| Gráfico de pizza e extensão do `GraficoBarras` (componentes compartilhados) | Criar `GraficoPizza` e estender o `GraficoBarras` (pedido do usuário) | CA-03, CA-05 | Decidido |

Nenhum `PEND-*` aberto. As decisões acima ainda não estão em `decisoes-aprovadas.md` porque a tela não tem pasta de spec; ficam registradas neste plano.

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/features/dashboard/` (nova) | `PainelKpis` e um componente por cartão (categoria, periodicidade, realizado / meta); funções puras de filtro por status, agrupamento e atingimento em `utils/`; `index.ts` exporta só `PainelKpis` |
| `src/features/kpis/` | `realizado` em tipo, schema (`'0'` inicial), `criar-kpi`, formulário e detalhe; exemplos com KPIs ativos em outras categorias e periodicidades; `index.ts` exporta `useKpis` e o tipo `Kpi` |
| `components/design-system/graficos` | `GraficoPizza` (novo, com tabela equivalente e sem animação com movimento reduzido); `GraficoBarras` com props opcionais de linha de referência, eixo de inteiros e rótulo mais largo, sem mudar o uso atual |
| `src/styles/` | Tokens `categoria-1` a `categoria-8` em `cores-claro.css` e `cores-escuro.css`, com contraste conferido nos dois temas; hexadecimais só em `marca.css` |
| `components/icons` | 8 ícones novos para as categorias, com nomes semânticos |
| `app/routes/inicio.tsx` | Rota fina com `TituloPagina` e `PainelKpis`, carregada sob demanda para o `recharts` não entrar no pacote inicial |
| Documentação | `REGISTRY.md`, página `/design-system`, `design-system.md` (tokens) e `folder-structure.md` (feature nova) |

Cada categoria recebe cor e ícone pela ordem do cadastro. Acima de 8, a cor se repete com outro ícone, sem repetir o par. Respeitar 100 linhas por arquivo e 30 por função.

## 6. HTTP, rotas e persistência

Sem HTTP: os dados vêm de `colecaoKpis` (memória, voltam aos exemplos ao recarregar). A rota `/` já existe em `paths.inicio` e em `rotas-publicas.tsx`; só muda o conteúdo e o carregamento. O item "Dashboard" e seu ícone no menu não mudam.

## 7. Critérios de aceite e testes

| CA | Fonte | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido (header padrão) | Dado o Dashboard, quando abre, então o `CabecalhoPagina` mostra a seção "Acompanhamento", o título "Dashboard" e a descrição, e a aba é "Dashboard \| FI KPI" | `src/app/router.test.tsx` › caso de `paths.inicio` nos testes de título e de cabeçalho | Integração |
| CA-01b | Pedido | Dado o Dashboard em 1920 px, então a faixa do cabeçalho ocupa a largura da área e o conteúdo respeita o limite de 72 rem | `e2e/cabecalho-pagina.spec.ts` › "CA-04: …" (ajustado para a faixa) | E2E |
| CA-02 | Pedido (só ativos) | Dado KPIs ativos, em stand-by e inativos, então os três gráficos contam só os ativos | `src/features/dashboard/components/painel-kpis.test.tsx` › "considera só os KPIs ativos" | Integração |
| CA-03 | Pedido (pizza) | Dado KPIs ativos de várias categorias, então a pizza mostra a quantidade e o percentual de cada categoria, cada uma com cor e ícone próprios | `src/features/dashboard/utils/agrupar-kpis.test.ts` › "agrupa por categoria" e `src/components/design-system/graficos/grafico-pizza.test.tsx` › "lista cada fatia com valor e percentual" | Unitário + Componente |
| CA-04 | Pedido (periodicidade) | Dado KPIs ativos, então o gráfico mostra a quantidade por periodicidade, na ordem do cadastro | `src/features/dashboard/utils/agrupar-kpis.test.ts` › "agrupa por periodicidade" | Unitário |
| CA-05 | Pedido e decisões 2 a 4 | Dado KPIs com realizado e meta, então o atingimento é realizado ÷ meta, ordenado pela distância até 100% (empate por código); realizado zero vale 0%; meta zero fica fora, com o aviso "N KPIs ativos com meta zero" | `src/features/dashboard/utils/atingimento.test.ts` › "ordena pela distância até a meta", "desempata pelo código", "trata realizado zero" e "exclui meta zero"; `painel-kpis.test.tsx` › "avisa os KPIs com meta zero" | Unitário + Integração |
| CA-06 | Decisão 1 | Dado o formulário de KPI, então "Realizado" começa em 0, é obrigatório, aceita só número, é salvo e mantido ao editar e aparece na visualização | `src/features/kpis/schemas/kpi-schema.test.ts` › "exige o realizado numérico"; `src/features/kpis/components/kpis-cadastro-edicao.test.tsx` › "mantém o realizado ao editar" | Unitário + Integração |
| CA-07 | Pedido (só ativos) | Dado nenhum KPI ativo, então cada cartão mostra "Nenhum KPI ativo para exibir." | `painel-kpis.test.tsx` › "mostra a mensagem vazia sem KPIs ativos" | Integração |
| CA-08 | Pedido (layout) | Dado 375 e 1280 px, então o Dashboard não rola na horizontal | `e2e/dashboard.spec.ts` › "não rola na horizontal em 375 e 1280 px" | E2E |

Ajustes em testes existentes, sem critério novo: `e2e/inicio.spec.ts`, `src/app/app.test.tsx` e a contagem de campos em `kpi-schema.test.ts`, que mudam com o cabeçalho e o campo novo.

`RF-*` do escopo: nenhum (tela sem spec).

## 8. Sequência de implementação

1. Testes primeiro: `realizado` no schema, na conversão, no formulário e na visualização; novos exemplos em `kpis-exemplo.ts` (ajustar os testes que contam 4 KPIs).
2. Funções puras de `features/dashboard/utils/` (filtro por status, agrupamento, atingimento), testes antes.
3. Tokens `categoria-*` nos dois temas, ícones e `GraficoPizza`; extensão do `GraficoBarras`.
4. Cartões, `PainelKpis`, rota `inicio.tsx` com carga sob demanda e cabeçalho padrão.
5. Documentação: `REGISTRY.md`, `/design-system`, `design-system.md`, `folder-structure.md`.
6. Verificação visual nos dois temas e em 375 px, comparando com `.context/design-refs/components/charts.png`.
7. Testes relacionados, cobertura, lint e build; depois cenário de testes manuais no Chrome (somente DEV ou QA), `test-report.md` e `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os critérios validados e as pendências.

## 10. Revisão visual (sandbox, 2026-12-19)

O usuário avaliou numa sandbox (já removida) três variantes de cada gráfico e do título e escolheu: título **Número** (assunto e descrição à esquerda, número principal à direita), categoria **Meia-lua**, periodicidade **Colunas** e realizado / meta **Painel de números**. Efeitos sobre o plano:

- **Gráficos próprios, sem `recharts`:** `GraficoPizza` e a extensão do `GraficoBarras` (seção 5) foram retirados; o desenho fica na feature `dashboard` (SVG e HTML). Nenhum componente compartilhado mudou, e a rota `/` volta a ser carregada junto com o pacote.
- **Tokens:** `categoria-1` a `categoria-8` ganham `categoria-N-foreground` (ícone sobre a cor) e nova paleta, validada para daltonismo e contraste ≥ 3:1 nos dois temas; novos `grafico-barra` e `grafico-meta`.
- **CA-09 (novo):** dado KPIs ativos, então o título de cada gráfico mostra o número principal (categorias, KPIs ativos, "N de M a até 10% da meta") — `painel-kpis.test.tsx` › "CA-09".
- CA-03 e CA-05 passam a ser verificados pelo texto de cada gráfico (lista de categorias, colunas e blocos), já que não há mais tabela equivalente; o aviso de meta zero não mudou.
