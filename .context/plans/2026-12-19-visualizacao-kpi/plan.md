# Plano de implementação — Visualização de um KPI

Data: 2026-12-19. Situação: aprovado (decisões D-01 a D-06 aprovadas; ver a pendência P-01 na seção 4).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Entrega a tela de relatório de um KPI específico, em `/kpis/:id`, com o acompanhamento completo (resumo, evolução, histórico e ficha), o ajuste do realizado (incrementar e decrementar) e a exportação em PDF. A tela abre pelo botão "Visualizar" da tabela de KPIs e pelo clique nos cards de "Realizado / meta" do dashboard.

Fora do escopo: backend, permissões, metas por período, desfazer ou editar lançamentos e exportação de vários KPIs.

Fontes funcionais: não há spec em `.context/functional-requirements/`, então não há `RF-*`. A fonte é o pedido do usuário e as decisões aprovadas; os critérios (`CA-*`) citam o pedido ou a decisão.

- [Decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md)

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

Reutilizado:

- `CabecalhoPagina` e `ConteudoPagina sobreposto` (`@/components/layouts`), `Cartao`, `Botao`, `Dica`, `CampoTexto`, `Etiqueta`, `Totalizadores` e `Totalizador`, `Tabela` (`@/components/design-system`).
- `GraficoArea` (`@/components/design-system/graficos`), com legenda, tabela equivalente e `prefers-reduced-motion`.
- `DetalheKpi` (`src/features/kpis/components/detalhe-kpi.tsx`) para a ficha do KPI; `colecaoKpis`, `useKpis` e `useColecaoEmMemoria` como fonte de dados; `criarColecaoEmMemoria` para a coleção de lançamentos.
- `calcularAtingimentos` e `formatarValorKpi` (hoje em `src/features/dashboard/utils/`), `TituloPagina`, `criarKpiTeste` (`src/testing/fabrica-kpi.ts`).
- Layouts `@container` e o padrão de rota fina de `src/app/routes/kpis.tsx` e `inicio.tsx`.

O que falta:

- **Histórico:** `Kpi` guarda só o `realizado` atual; não há lançamentos.
- **Rota do KPI:** não existe rota com parâmetro.
- **Impressão:** não há estilos de impressão; o `AppShell` mostra menu e marca-d'água.
- **Cálculo de atingimento:** vive em `dashboard`, e a tela do KPI precisa dele. Uma feature só importa a outra pela API pública, e `dashboard` já importa `kpis`; por isso o cálculo e a formatação passam para `kpis` (evita dependência circular), e `dashboard` os importa de `@/features/kpis`.
- **Ícones:** voltar, incrementar, decrementar e exportar não existem em `@/components/icons`.
- **Links nos cards:** `BlocoAtingimento` é um `li` sem ação.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Histórico de ajustes | D-01: registra data e hora, valor anterior, variação, novo valor e observação opcional; sem autor | CA-04, CA-07 | Decidido |
| Exportação em PDF | D-02: impressão do navegador com layout A4 próprio, sem dependência nova | CA-08 | Decidido |
| Forma do ajuste | D-03: "Quantidade" maior que zero, com decimais, e botões "Incrementar" e "Decrementar" | CA-04, CA-05 | Decidido |
| Limites do ajuste | D-04: qualquer status; resultado negativo permitido | CA-04 | Decidido |
| Edição pelo cadastro | D-05: mudar o realizado em "Editar" também gera lançamento | CA-07 | Decidido |
| `AppShell` na impressão | D-06: ocultar menu e marca-d'água ao imprimir | CA-08 | Decidido |
| Histórico dos KPIs que já têm realizado (exemplos e KPIs criados com realizado maior que zero) | **Pergunta:** nascem sem lançamentos, com o realizado atual como ponto inicial do gráfico, ou ganham um lançamento "Valor inicial"? Recomendação: sem lançamentos, com o gráfico partindo do realizado atual | CA-03, CA-04 | **Aberta**: bloqueia só o ponto inicial do gráfico e do histórico |

Nenhum `PEND-*` aberto. Ao resolver P-01, registre a resposta em `decisoes-aprovadas.md`.

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/features/kpis/` | Tipo e coleção de lançamentos (`data/`), função única de ajuste com arredondamento decimal (`utils/`), schema da quantidade (`schemas/`), hook do relatório, componentes da tela (resumo, ajuste, evolução, histórico, ficha) e `index.ts` exportando `RelatorioKpi` e o necessário ao dashboard; `calcularAtingimentos` e `formatarValorKpi` movidos de `dashboard` |
| `src/features/kpis/` (alterações) | "Visualizar" da tabela vira link para o relatório; `GavetaKpi` perde o modo visualizar; editar o realizado grava lançamento; excluir o KPI apaga seus lançamentos |
| `src/features/dashboard/` | `BlocoAtingimento` vira link para o relatório do KPI (clique e teclado); imports do cálculo passam a vir de `@/features/kpis` |
| `src/app/routes/kpi.tsx` (novo) | Rota fina com `TituloPagina` (código e nome do KPI) e `RelatorioKpi`; carregada sob demanda por causa do `recharts` |
| `src/components/layouts/app-shell.tsx` | Oculta menu, barra e marca-d'água na impressão (D-06), sem mudar a tela |
| `src/index.css` | Estilos de impressão: A4, tema claro, sem botões nem campos, sem quebrar cartões entre páginas |
| `src/components/icons/` | Ícones novos com nomes semânticos (voltar, incrementar, decrementar, exportar) |
| Documentação | `REGISTRY.md` (alteração do `AppShell`), `folder-structure.md` (rota e responsabilidades da feature) |

Respeitar 100 linhas por arquivo e 30 por função.

## 6. HTTP, rotas e persistência

Sem HTTP: os dados vêm de `colecaoKpis` e da nova coleção de lançamentos (memória, voltam aos exemplos ao recarregar). Rota nova: `paths.kpi = '/kpis/:id'` em `src/config/paths.ts`, registrada em `src/app/rotas-publicas.tsx` e atualizando o teste de títulos do router. Sem item novo no menu, portanto sem ícone de menu. KPI inexistente mostra "KPI não encontrado" com link para a lista.

## 7. Critérios de aceite e testes

| CA | Fonte | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido | Dado a tabela de KPIs, quando clica em "Visualizar" de um KPI, então abre o relatório daquele KPI | `src/features/kpis/components/kpis-cadastro-acoes.test.tsx` › "visualizar abre o relatório do KPI" (substitui o caso da gaveta) | Integração |
| CA-02 | Pedido | Dado o dashboard, quando clica (ou aciona pelo teclado) o card de um KPI em "Realizado / meta", então abre o relatório desse KPI | `src/features/dashboard/components/painel-kpis.test.tsx` › "CA-02: o card abre o relatório do KPI" | Integração |
| CA-03 | Pedido | Dado o relatório, então mostra resumo (realizado, meta, atingimento, diferença, polaridade e status) e a ficha completa; com meta zero, o atingimento aparece como "—" | `src/features/kpis/components/relatorio-kpi.test.tsx` › "mostra resumo e ficha" e "mostra — com meta zero" | Integração |
| CA-04 | Pedido, D-01, D-03, D-04 | Dado uma quantidade válida, quando incrementa ou decrementa, então o realizado, o atingimento, o gráfico e o histórico se atualizam, com o lançamento (data e hora, valor anterior, variação, novo valor e observação); vale em qualquer status e aceita resultado negativo e decimais | `src/features/kpis/utils/ajustar-realizado.test.ts` › "soma", "subtrai", "arredonda decimais", "aceita negativo"; `relatorio-kpi.test.tsx` › "incrementar e decrementar atualizam a tela e o histórico" | Unitário + Integração |
| CA-05 | D-03 | Dado quantidade vazia, zero, negativa ou inválida, então mostra o erro e não altera o realizado nem o histórico | `src/features/kpis/schemas/ajuste-schema.test.ts` › "rejeita vazio, zero, negativo e texto" | Unitário |
| CA-06 | Pedido | Dado um ajuste no relatório, quando volta ao dashboard, então o card mostra o novo realizado e o atingimento | `e2e/relatorio-kpi.spec.ts` › "CA-06: o ajuste aparece no dashboard" | E2E |
| CA-07 | D-05 | Dado o formulário de edição, quando o realizado muda, então gera lançamento; quando o KPI é excluído, os lançamentos dele são removidos | `kpis-cadastro-edicao.test.tsx` › "CA-07: mudar o realizado gera lançamento"; `kpis-cadastro-acoes.test.tsx` › "CA-07: excluir remove os lançamentos" | Integração |
| CA-08 | Pedido, D-02, D-06 | Dado o relatório, quando clica em "Exportar PDF", então abre a impressão do navegador; na mídia de impressão só o relatório aparece (sem menu, marca-d'água, botões nem campos) | `relatorio-kpi.test.tsx` › "Exportar PDF chama a impressão"; `e2e/relatorio-kpi.spec.ts` › "CA-08: a impressão oculta menu e controles" (`emulateMedia` print) | Integração + E2E |
| CA-09 | Pedido | Dado um id inexistente, então mostra "KPI não encontrado" com link para a lista de KPIs | `relatorio-kpi.test.tsx` › "mostra KPI não encontrado" | Integração |
| CA-10 | Regra de rotas | Dado a rota do KPI, então a aba é "<código> — <nome> \| FI KPI"; e em 375 e 1280 px não há rolagem horizontal | `src/app/router.test.tsx` › caso de `paths.kpi`; `e2e/relatorio-kpi.spec.ts` › "CA-10: não rola na horizontal em 375 e 1280 px" | Integração + E2E |

Ajustes em testes existentes, sem critério novo: `kpis-cadastro-acoes.test.tsx` (retira o caso da gaveta de visualização), testes de `dashboard` que importam o cálculo movido e `src/app/router.test.tsx` (rota nova).

`RF-*` do escopo: nenhum (tela sem spec).

CA-03 e CA-04 dependem de P-01 apenas para o ponto inicial do gráfico e do histórico dos KPIs que já têm realizado; os demais comportamentos não são bloqueados.

## 8. Sequência de implementação

1. Testes primeiro, depois a coleção de lançamentos, o schema da quantidade e a função de ajuste em `features/kpis`; mover `calcularAtingimentos` e `formatarValorKpi` de `dashboard` para `kpis`, ajustando imports e testes.
2. Rota: `paths.kpi`, `rotas-publicas.tsx`, `routes/kpi.tsx` carregada sob demanda e teste de título.
3. Tela: resumo, ajuste, evolução (`GraficoArea`), histórico (`Tabela`) e ficha (`DetalheKpi`), só com componentes do design system; estado de KPI não encontrado.
4. Acessos: "Visualizar" da tabela e cards de "Realizado / meta" viram links; remover o modo visualizar da `GavetaKpi`; gravar lançamento ao editar e apagar ao excluir.
5. PDF: botão "Exportar PDF", estilos de impressão e ajuste do `AppShell`.
6. Documentação: `REGISTRY.md` e `folder-structure.md`.
7. Verificação visual nos dois temas, em 375 px e na visualização de impressão, comparando com a referência de gráficos em `.context/design-refs/components/charts.png`.
8. Testes relacionados, cobertura, lint e build; depois cenário de testes manuais no Chrome (somente DEV ou QA), `test-report.md` e `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os critérios validados e as pendências.
