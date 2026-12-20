# Plano de implementação — Ajustes de KPIs e select — KPIs fora de Cadastros

Data: 2026-12-20. Situação: implementado; testes manuais pendentes. Registro futuro: `execution-01-kpis-fora-de-cadastros.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Tira a tela de KPIs do módulo de cadastros: item próprio no menu, endereço e seção novos. Fora: mudanças na listagem, no formulário e nas ações da linha.

**Depende de:** nenhum.

**Habilita:** nenhum outro plano.

Fontes:

- Pedido do usuário em 2026-12-20. Não há spec nem `RF-*`: os critérios citam o item do pedido.
- Regras: [routing.md](../../rules/routing.md) e [icons.md](../../rules/icons.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/app` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/cadastros-kpi.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/app/**" src/app`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `src/components/layouts/nav-config.tsx`: "KPIs" é subitem de "Cadastros"; `ItemNavegacao` já atende itens sem subitens.
- `src/config/paths.ts`: `kpis` é `/cadastros/kpis`; o relatório já fica em `/kpis/:id`. Com `/kpis`, o menu também marca "KPIs" como ativo no relatório.
- `src/features/kpis/components/kpis-cadastro.tsx`: `secao="Cadastros"` fixo.
- Usam o endereço ou o menu antigo: `router.test.tsx`, `kpis-rota.test.tsx`, `relatorio-kpi.test.tsx` e os E2E `cadastros-kpi`, `cabecalho-pagina` e `ajustes-visuais`.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| P-1 | Endereço `/kpis`, com `/cadastros/kpis` redirecionando para ele, e seção "Acompanhamento" no cabeçalho? | CA-01.02, CA-01.03 | Aprovada em 2026-12-20 (D-35) |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/layouts/nav-config.tsx` | "KPIs" entre Dashboard e Cadastros, com `IconeKpis`; Cadastros com Unidades e Categorias |
| `src/config/paths.ts` | `kpis: '/kpis'` |
| `src/app/rotas-publicas.tsx` | Redirecionamento do endereço antigo (P-1) |
| `src/features/kpis/components/kpis-cadastro.tsx` | Nova seção do cabeçalho (P-1) |
| `.context/rules/folder-structure.md` | Endereço atualizado da tela |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Muda a rota da listagem, conforme P-1. Sem HTTP. As chaves do `localStorage` não mudam.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01.01 | Item 1 | Dado o menu, quando abro o sistema, então "KPIs" aparece sem abrir "Cadastros"; e, ao abrir o grupo, há só Unidades e Categorias | `src/app/router.test.tsx` › "mostra KPIs no menu, fora do grupo Cadastros" | Integração |
| CA-01.02 | Item 1, P-1 | Dado o endereço `/kpis` ou `/cadastros/kpis`, quando o abro, então vejo a listagem em `/kpis` | `src/app/kpis-rota.test.tsx` › "/kpis mostra a listagem" e "o endereço antigo leva a /kpis" | Integração |
| CA-01.03 | Item 1, P-1 | Dada a tela de KPIs, quando ela abre, então a seção do cabeçalho é "Acompanhamento" | `src/app/router.test.tsx` › "mostra em %s (%s) a descrição e a seção no cabeçalho" | Integração |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Confirmar P-1 e registrá-la em [decisoes-aprovadas.md](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md).
2. Mover o item no menu (CA-01.01).
3. Trocar o endereço, criar o redirecionamento e mudar a seção (CA-01.02, CA-01.03).
4. Atualizar os testes e E2E que usam o endereço ou o menu antigo.
5. Atualizar `folder-structure.md` e verificar testes, cobertura, lint e build.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- Testes manuais em DEV ou QA com a skill `screen-test-scenarios`, registrados em `test-report.md`.
- `execution-01-kpis-fora-de-cadastros.md` preenchido com os critérios validados e as pendências.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
