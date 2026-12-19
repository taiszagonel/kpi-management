# Execução — Componentes de dados — Tabela

Data: 2026-12-19. Plano: [plan-04-tabela.md](plan-04-tabela.md). Implementação em `src/components/design-system/tabela/` e `src/features/design-system/`.

## Funcionalidades entregues

- `Tabela<T>`: colunas com `valorOrdenacao` opcional, ordenação local por uma coluna (crescente ↔ decrescente, `aria-sort`), linha expansível com `detalhe`, `acaoLinha`, legenda acessível e mensagem de lista vazia. Sem moldura: só a região da tabela rola na horizontal.
- `ordenarLinhas`: função pura, sem alterar a lista, texto comparado em `pt-BR`.
- `Etiqueta` (com ícone opcional) e `MiniBarras` (SVG com texto alternativo).
- Token `linha-destacada` nos dois temas, em `/design-system` (tokens e contraste AA com `foreground`); ícones de ordenação e de linha aberta ou fechada, `IconeEmail` e `IconeAnuncio`.
- Seção "Tabela" em `/design-system` (12 seções); `REGISTRY.md` atualizado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system src/features/design-system` | 18 arquivos, 45 testes passando |
| cobertura de `src/components/design-system/tabela/**` | 100% linhas, statements, funções e branches |
| `npm run lint` e `npm run build` | sem erros |
| `playwright test componentes-dados design-system` | 14 passando, com config temporária (`reuseExistingServer`), já removida |

Conferência visual por captura em 1280 px, nos dois temas: linha aberta com destaque, insight, canal, mini barras e ação por linha conforme a referência.

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-04.01 | `tabela.test.tsx` › "CA-04.01: ordena pela coluna e informa a direção"; `ordenar-linhas.test.ts` › "CA-04.01: ordena números e textos sem alterar a lista" |
| CA-04.02 | `tabela.test.tsx` › "CA-04.02: expande a linha por teclado" (e sem detalhe, sem botão) |
| CA-04.03 | `e2e/componentes-dados.spec.ts` › "CA-04.03: rola só a tabela em 375 px" |
| CA-04.04 | `tabela.test.tsx` › "CA-04.04: mostra mensagem sem linhas" |

## Decisões e riscos

- A região rolável é `relative`: sem isso, os elementos `sr-only` (absolutos) escapavam do `overflow` e criavam rolagem horizontal na página.
- `muted-foreground` sobre `linha-destacada` não passa AA no tema escuro; a linha aberta só leva texto `foreground`, e o par de contraste registrado é só esse.
- `Etiqueta` e `MiniBarras` não têm teste próprio (não listados no plano); são exercidos pela página `/design-system`.

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Comparação em DEV e captura em 375 px | Captura só em 1280 px; 375 px coberta apenas pelo E2E de rolagem |
| Cenário de testes manuais e `test-report.md` (etapa 4) | Não executados |
