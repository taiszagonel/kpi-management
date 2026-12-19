# Plano de implementação — Design system — Marca FI Group e página `/design-system`

Data: 2026-12-19. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

**Dentro:** tokens de marca (cores, gradientes, fonte), correção dos usos afetados, componente `Logo`, ajuste do `Botao` e a página `/design-system`.

**Fora:** outros componentes (campo, cartão, abas, tabela), tema escuro global com persistência, troca da marca no `AppShell` e telas de negócio.

Fontes:

- Referências visuais em `.context/design-refs/`: `colour-system/colour-palette.png`, `colour-system/color-contrast.png`, `typography/instructions.png` e `logos/*.svg`.
- Ferramenta interna sem spec funcional: os critérios `DS-*` deste plano substituem os `RF-*`, e a etapa 1 do SDD foi pulada.
- Regras: [design-system.md](../../rules/design-system.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Esta entrega é a exceção prevista na diretriz 4: o pedido do usuário é justamente criar o `Logo` e ajustar o `Botao`.

## 3. Diagnóstico do projeto

Reutilizados:

- `Botao` (`src/components/design-system/botao.tsx`), `TituloPagina`, `AppShell`, `cn` e os ícones de `@/components/icons`.
- Rota lazy com exclusão em produção em `src/app/rotas-publicas.tsx` e teste de títulos em `src/app/router.test.tsx`.
- Tokens de forma, sombra, altura de controle, foco e movimento de `src/styles/tema.css`, que já existem e ficam como estão.
- Playwright configurado com servidor de desenvolvimento (`playwright.config.ts`).

O que falta ou muda:

- As cores atuais são azuis e genéricas, sem a marca. A fonte é `ui-sans-serif`.
- `text-primary` é usado em `nao-encontrada.tsx` e `app-shell.tsx`. O amarelo sobre `#fafafa` tem contraste de 1,9:1.
- O hover do `Botao` usa `opacity-90`, que reduz o contraste.
- Não há feature `design-system`, componente `Logo` nem ativos em `src/assets/`.
- O jsdom não processa o CSS do Tailwind: cores computadas e contraste só se verificam no Playwright.
- Os cinco SVGs do logo têm `viewBox` 1080×1080, mas o desenho ocupa só a região `118 280 843 590`.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Fonte da marca (Century Gothic) sem licença web | Decidido: usar a Jost, do Google Fonts, pelo pacote `@fontsource-variable/jost`. É um substituto; com a licença, basta trocar o pacote e a pilha em `tema.css` | DS-02, DS-03 | Decidido |
| Valores derivados de `muted-foreground`, `border`, `input`, `accent` e gráficos | Aprovados na seção 6 | DS-03, DS-04 | Decidido |
| Cor `informacao` (azul) sem equivalente no guia | Manter como cor funcional, fora da marca, ajustando só se o contraste falhar | DS-04 | Aberta: o usuário ainda não confirmou |
| Versões azuis do logo | Mostrar na página como "em transição"; não usar no app | DS-08 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/styles/` | `marca.css` (cores brutas e gradientes); `cores-claro.css` e `cores-escuro.css` apontam para ele; `tema.css` ganha a fonte, os tokens de hover e os de gradiente. Hexadecimais só aqui. |
| `src/index.css` | Importa `marca.css` e a fonte (`@fontsource-variable/jost/wght.css` e `wght-italic.css`). |
| `src/assets/logos/` | Os cinco SVGs, sem recolorir. |
| `src/components/design-system/` | `logo.tsx` (e teste), recortando o `viewBox` em `118 280 843 590`; `botao.tsx` com tokens de hover no lugar de `opacity-90`. |
| `src/features/design-system/` | Um arquivo por seção, `index.ts` público, utilitário de contraste e leitura de tokens no CSS. |
| `src/app/routes/design-system.tsx` | Casca fina: título da aba e a feature. |
| `src/app/routes/nao-encontrada.tsx`, `src/components/layouts/app-shell.tsx` | Troca de `text-primary` por cor legível. |
| Documentação | `REGISTRY.md`, `design-system.md` e `folder-structure.md` (nova feature). |

## 6. Tokens e valores

Marca: amarelo `#efac14`, cinza-escuro `#374a66`, quase branco `#fafafa`, lilás `#afafc3`, preto, e variações `#fceed6`, `#eaeff7` e `#edeff1`.

Gradientes:

1. `#efac14` → `#ffcb56`
2. `#efac14` → `#fceed6`
3. `#374a66` → `#202b3b` → `#161e29`
4. `#afafc3` → `#edeff1`
5. `#edeff1` → `#fafafa`

Semânticos, tema claro: `background` `#fafafa`, `foreground` `#374a66`, `card` e `popover` branco, `primary` `#efac14` com texto `#374a66`, `secondary` `#374a66` com texto `#fafafa`, `accent` `#fceed6`, `muted` `#edeff1`, `ring` `#374a66`.

Semânticos, tema escuro: `background` `#161e29`, `foreground` `#fafafa`, `card` e `popover` `#202b3b`, `primary` `#efac14` com texto `#161e29`, `secondary` `#374a66` com texto `#fafafa`, `ring` `#efac14`.

Derivados, identificados como tais na página:

| Token | Claro | Escuro | Contraste |
|---|---|---|---|
| `muted` | `#edeff1` | `#202b3b` | — |
| `muted-foreground` | `#5a6a82` | `#afafc3` | 4,77:1 sobre `muted` (claro) e 6,63:1 (escuro) |
| `accent` | `#fceed6` | `#374a66` | texto `#374a66` (7,86:1) e `#fafafa` (8,62:1) |
| `border` | `#edeff1` | `#374a66` | decorativo |
| `input` | `#7d7d96` | `#7d8798` | 3,84:1 sobre o fundo e 3,94:1 sobre o cartão |
| hover do primário | `#ffcb56` | `#ffcb56` | 5,97:1 com texto `#374a66` |
| `grafico-1` a `grafico-5` | cinza-escuro, amarelo, lilás e variações | amarelo, lilás, branco e variações | ao menos 3:1 sobre o cartão |

`destructive`, `sucesso`, `alerta`, `informacao` e `neutro` não constam no guia: mantêm os valores atuais e são identificados como "funcionais, fora da marca".

Contraste de referência do guia (texto sobre fundo): branco/`#efac14` 1,98 e `#efac14`/`#fceed6` 1,73 não servem para texto; branco/`#afafc3` 2,16 não serve; `#374a66`/`#afafc3` 4,17 só para texto grande; `#374a66`/`#efac14` 4,53 e branco/`#374a66` 9,00 passam no AA.

## 7. Critérios de aceite e testes

| CA | RF | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | DS-01 | Dado o ambiente de desenvolvimento, quando abro `/design-system`, então vejo o título "Design system" e a aba `Design system \| FI KPI`; em produção a rota não existe | `src/app/router.test.tsx` › casos existentes de título e "não expõe o design system em produção" | Integração |
| CA-02 | DS-02 | Dado a página, quando a leio, então cada cor e gradiente do guia aparece com o código do guia e a página usa a fonte Jost nos pesos de 300 a 900 e em itálico | `e2e/design-system.spec.ts` › "mostra as cores, os gradientes e a fonte da marca" | E2E |
| CA-03 | DS-03 | Dado cada tema, quando leio a seção de tokens, então todo token semântico aparece com o valor computado real | `e2e/design-system.spec.ts` › "mostra todos os tokens nos dois temas" | E2E |
| CA-04 | DS-04 | Dado cada par de texto e fundo dos tokens, em cada tema, então a razão de contraste atinge o mínimo AA (4,5:1 para texto; 3:1 para foco e bordas de controles) | `e2e/design-system.spec.ts` › "todos os pares de texto e fundo passam no AA nos dois temas" e `src/features/design-system/utils/contraste.test.ts` › "calcula a razão de contraste" | E2E + Unitário |
| CA-05 | DS-05 | Dado o seletor de tema, quando o aciono, então só a área da página muda de tema e o botão informa o estado a leitores de tela | `src/features/design-system/components/seletor-tema.test.tsx` › "alterna o tema da área e informa o estado" | Componente |
| CA-06 | DS-06 | Dado a navegação por âncoras, quando uso o teclado, então chego a cada seção; sem rolagem horizontal em 375 px e 1280 px | `e2e/design-system.spec.ts` › "navega pelas seções por teclado" e "não rola na horizontal em 375 e 1280 px" | E2E |
| CA-07 | DS-07 | Dado a seção de botões, quando a leio, então aparecem todas as variantes × tamanhos, o estado desabilitado e o foco | `src/features/design-system/components/secao-botoes.test.tsx` › "mostra todas as variantes, tamanhos e estados" | Componente |
| CA-08 | DS-08 | Dado o `Logo`, quando renderizo em fundo claro ou escuro, então tem nome acessível e usa a versão adequada ao fundo; a seção mostra as cinco versões, as azuis como "em transição" | `src/components/design-system/logo.test.tsx` › "tem nome acessível e escolhe a versão pelo fundo" e `src/features/design-system/components/secao-logo.test.tsx` › "mostra as cinco versões" | Componente |

`DS-*` sem critério: nenhum. Não há testes novos para o `Botao` além de CA-07, porque `botao.test.tsx` já cobre clique e estado desabilitado.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Gravar este plano e instalar `@fontsource-variable/jost`.
2. Tokens: `marca.css`, `cores-claro.css`, `cores-escuro.css`, `tema.css` e `index.css` (CA-02, CA-03, CA-04).
3. Usos afetados: `text-primary` em `nao-encontrada.tsx` e `app-shell.tsx`, e o hover em `botao.tsx`.
4. `Logo` e os ativos em `src/assets/logos/` (CA-08).
5. Feature `design-system`: utilitários (`contraste.ts`, leitura de tokens) e uma seção por arquivo, com navegação e seletor de tema (CA-02 a CA-08).
6. Rota `design-system.tsx` reduzida a uma casca fina (CA-01).
7. Documentação: `REGISTRY.md`, `design-system.md` (removendo "Ainda não há cores de marca") e `folder-structure.md`.
8. Verificação: testes relacionados, cobertura, lint, build e comparação visual com as referências em DEV, nos dois temas e nas duas larguras. Em seguida, `test-report.md` e `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os `DS-*` validados e as pendências, e `test-report.md` escrito.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
