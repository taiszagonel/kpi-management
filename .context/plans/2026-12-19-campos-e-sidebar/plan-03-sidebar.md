# Plano de implementação — Campos e sidebar — Sidebar

Data: 2026-12-19. Situação: implementado, testes manuais pendentes. Registro futuro: `execution-03-sidebar.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega a navegação lateral do `AppShell`, expandida, recolhida e em gaveta no celular, e o logo reduzido "fi". Fora: reordenar itens arrastando, conteúdo do seletor do topo e itens de telas que ainda não existem.

**Depende de:** plano 01 de [2026-12-19-componentes-dados](../2026-12-19-componentes-dados/README.md) (botão só de ícone).

**Habilita:** menu das próximas telas.

Fontes:

- Referência visual: [sidebar.png](../../design-refs/components/sidebar.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/layouts/barra-lateral` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/barra-lateral.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/layouts/barra-lateral/**" src/components/layouts/barra-lateral`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- O `AppShell` tem só um cabeçalho com o logo azul; a sidebar o substitui.
- `exibirDesignSystem` chega a `criarRotas`, mas não ao `RootRoute` nem ao `AppShell`.
- Nos SVGs do logo, o "f", a haste do "i" e o ponto já são três traçados separados.
- `app-shell.test.tsx` e o caso "troca só a área da página de tema" do E2E dependem do `<header>` atual.
- O menu real terá só "Início" e, fora de produção, "Design system"; grupos e contadores aparecem na demonstração.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Cabeçalho atual | A sidebar o substitui; no celular fica uma barra fina com o botão da gaveta | CA-03.05 | Decidido |
| Seletor do topo ("Task manager") | Área opcional, vazia por enquanto | — | Decidido |
| Logo da sidebar recolhida | SVG novo só com as iniciais "fi", a partir dos existentes | CA-03.07 | Decidido |
| Tema | Escura nos dois temas, como na referência | todos | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/assets/logos/` | `logo-fi-branco.svg` e `logo-fi-preto.svg`: os três traçados originais, sem redesenho, com `viewBox` justo; os SVGs atuais ficam intactos |
| `src/components/design-system/logo.tsx` | Opção `reduzido`, com o mesmo nome acessível |
| `src/components/layouts/barra-lateral/` | `barra-lateral.tsx`, `item-navegacao.tsx`, `grupo-navegacao.tsx`, `gaveta-navegacao.tsx` e `use-barra-recolhida.ts` |
| `src/components/layouts/nav-config.tsx` | Itens tipados com rótulo, rota, ícone, contador e subitens; ícones diferentes entre si |
| `src/components/ui/` | Dialog, Popover, Tooltip e Collapsible gerados pelo CLI do shadcn |
| `src/styles/` | Tokens `sidebar`, `sidebar-foreground`, `sidebar-muted-foreground`, `sidebar-accent` e `sidebar-border` nos dois temas |
| `src/components/layouts/app-shell.tsx`, `src/app/` | Sidebar no lugar do cabeçalho; `exibirDesignSystem` passa de `criarRotas` ao `AppShell` |
| `src/features/design-system/` | `secao-barra-lateral.tsx`, logo reduzido em `secao-logo.tsx`, tokens e pares de contraste |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Sem HTTP nem rota nova. A escolha entre expandida e recolhida fica no `localStorage` (`fi-kpi:barra-recolhida`), lida como `unknown` e validada; valor inválido ou armazenamento indisponível equivale a expandida.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-03.01 | CS-09 | Dada a rota atual, quando vejo o menu, então o item dela tem destaque e `aria-current="page"` | `src/components/layouts/barra-lateral/barra-lateral.test.tsx` › "marca o item da rota atual" | Componente |
| CA-03.02 | CS-10 | Dada a sidebar, quando a recolho, então cada item e aviso mantém o nome acessível | `src/components/layouts/barra-lateral/barra-lateral.test.tsx` › "mantém os nomes ao recolher" | Componente |
| CA-03.03 | CS-11 | Dado um grupo, quando o aciono por teclado, então os subitens aparecem e `aria-expanded` muda, expandida ou recolhida | `src/components/layouts/barra-lateral/grupo-navegacao.test.tsx` › "abre por teclado" e "abre o painel quando recolhida" | Componente |
| CA-03.04 | CS-12 | Dada a sidebar recolhida, quando recarrego a página, então continua recolhida; valor salvo inválido a deixa expandida | `e2e/barra-lateral.spec.ts` › "mantém a escolha ao recarregar" e `src/components/layouts/barra-lateral/use-barra-recolhida.test.ts` › "ignora valor inválido" | E2E + Unitário |
| CA-03.05 | CS-13 | Dada a largura de 375 px, quando abro a gaveta, então ela fecha ao navegar e com Esc; com Esc, o foco volta ao botão | `e2e/barra-lateral.spec.ts` › "fecha a gaveta com Esc e ao navegar" | E2E |
| CA-03.06 | CS-14 | Dada a produção, quando vejo o menu, então "Design system" não aparece | `src/app/router.test.tsx` › "não mostra o design system no menu em produção" | Integração |
| CA-03.07 | CS-15 | Dada a sidebar, quando recolhida, então mostra o logo "fi" com o nome "FI Group"; expandida, o completo | `src/components/design-system/logo.test.tsx` › "usa a versão reduzida" e `src/components/layouts/app-shell.test.tsx` › "troca o logo ao recolher" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Criar os SVGs reduzidos e a opção `reduzido` (CA-03.07).
2. Adicionar os tokens `sidebar-*` e verificar o contraste.
3. Criar itens, configuração e destaque da rota (CA-03.01).
4. Criar o recolhimento, a persistência e as dicas de nome (CA-03.02, CA-03.04).
5. Criar os grupos (CA-03.03).
6. Trocar o cabeçalho do `AppShell`, criar a gaveta e ajustar os testes que dependiam dele (CA-03.05, CA-03.06).
7. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
8. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
9. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-03-sidebar.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
