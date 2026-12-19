# Plano de implementação — Cabeçalho de página nos cadastros

Data: 2026-12-19. Situação: aprovado pelo usuário ("pode aplicar", sobre a variante Manchete da sandbox). Execução em [execution.md](execution.md).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Aplicar às telas de KPIs, Unidades e Periodicidades o cabeçalho escolhido numa sandbox visual (variante Manchete, já removida): faixa com o fundo e as cores da barra lateral, colada ao menu e com toda a largura restante, enquanto o conteúdo continua limitado a 72 rem e sobe sobre a faixa. O cabeçalho mostra a seção ("Cadastros"), o nome da tela e uma descrição.

Fora do escopo, por falta de especificação das telas (não há `RF-*` em `.context/functional-requirements/`):

- contadores e filtro por situação (Ativo, Em revisão, Inativo), que na sandbox usam dados fictícios;
- botões "Novo …" e "Exportar";
- cabeçalho do Dashboard, da página de erro e do design system (mantêm o visual atual).

Fontes: a sandbox visual (removida ao fim da entrega), [regras do design system](../../rules/design-system.md) e `.context/design-refs/components/sidebar.png`. Não há `RF-*`: a mudança é de layout e design system.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `AppShell` limita a largura de toda página (`<main class="mx-auto max-w-6xl px-6 py-8">`), então um cabeçalho de largura total exige tirar esse limite do shell e levá-lo para um componente de conteúdo.
- Páginas que dependiam do limite: Dashboard, página não encontrada e design system. A `ErroRota` tem o próprio `<main>`.
- A barra lateral tem `border-r` com a cor `sidebar-border`, que apareceria como uma linha entre o menu e o cabeçalho.
- A escala tipográfica não tem um estilo para o título grande (3,75 rem).
- Reutilizados: `Cartao` (moldura do conteúdo), tokens `sidebar*`, `primary`, `rounded-painel`, `shadow-cartao`.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Textos das descrições das três telas são sugestões (vêm da sandbox) | Usar as sugestões; confirmar com o negócio | CA-01 | Aberta |
| Situações (Ativo, Em revisão, Inativo), contadores, "Novo …" e "Exportar" não têm especificação | Fora do escopo; sem componente nem prop sem uso | — | Aberta (depende da spec das telas) |
| Dashboard e design system seguem sem cabeçalho de faixa | Mantêm o visual atual, só passam pelo `ConteudoPagina` | CA-04 | Decidido |

## 5. Arquitetura e reutilização

- `src/components/layouts/cabecalho-pagina.tsx` (`CabecalhoPagina`) e `conteudo-pagina.tsx` (`ConteudoPagina`, com `sobreposto`): novos componentes de layout compartilhados, pedidos pelo usuário.
- `app-shell.tsx`: `<main>` sem largura máxima nem margem, marcado como `@container`.
- `barra-lateral.tsx`: sem `border-r`.
- `tema.css` e `utils.ts`: estilo `text-titulo-destaque`.
- Rotas: `kpis`, `unidades` e `periodicidades` com o cabeçalho; `inicio`, `nao-encontrada` e `design-system` envolvem o conteúdo em `ConteudoPagina`.
- `/design-system`: seção "Cabeçalho de página" e estilo novo na tipografia. Registro em `src/components/REGISTRY.md`; regras `design-system.md` e `routing.md`.

## 6. HTTP, rotas e persistência

Não se aplica: nenhuma rota nova, nenhum dado novo.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Dado KPIs, Unidades ou Periodicidades, quando abro a tela, então o cabeçalho mostra "Cadastros", o nome como `h1` e a descrição | `src/app/router.test.tsx` › "CA-01: mostra a seção e a descrição em …" | Integração |
| CA-02 | Dado o `CabecalhoPagina`, quando recebe seção, título e descrição, então os exibe, com o título como `h1` (ou no nível pedido em `nivelTitulo`, para não repetir o `h1` da página, como no exemplo do design system) | `src/components/layouts/cabecalho-pagina.test.tsx` › "CA-02: mostra a seção, o título e a descrição" e "CA-02: usa o nível de título pedido…" | Unidade |
| CA-03 | Dado 1280 ou 1920 px, então o cabeçalho encosta no menu e ocupa a largura restante, e o cartão do conteúdo não passa de 72 rem e fica centralizado | `e2e/cabecalho-pagina.spec.ts` › "CA-03: …" | E2E |
| CA-04 | Dado o Dashboard, então o conteúdo mantém a margem e o limite de 72 rem de antes | `e2e/cabecalho-pagina.spec.ts` › "CA-04: …" | E2E |
| CA-05 | Dado o estilo `text-titulo-destaque` junto de uma cor, então `cn` preserva os dois | `src/lib/utils.test.ts` › "preserva os estilos nomeados…" | Unidade |
| CA-06 | Dado a página `/design-system`, então a nova seção aparece e tem link na navegação | `src/features/design-system/components/pagina-design-system.test.tsx` › "DS-06" (13 links) | Integração |
| CA-07 | Dado 375 e 1280 px, então as três telas não rolam na horizontal | `e2e/cabecalho-pagina.spec.ts` › "CA-07: …" | E2E |

## 8. Sequência de implementação

1. Testes (vermelho): CA-01, CA-02, CA-05, CA-06 e o E2E. 2. Estilo `titulo-destaque`. 3. `CabecalhoPagina` e `ConteudoPagina`. 4. `AppShell` e barra lateral. 5. Rotas. 6. Página `/design-system`, registro e regras. 7. Verificação e capturas.

## 9. Definição de conclusão

- Vitest dos arquivos alterados e E2E de cabeçalho, design system, início e barra lateral passando.
- Cobertura mínima de 80% nos arquivos novos.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido.
