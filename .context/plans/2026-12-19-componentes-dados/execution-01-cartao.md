# Execução — Componentes de dados — Cartão

Data: 2026-12-19. Plano: [plan-01-cartao.md](plan-01-cartao.md). Implementação em `src/components/design-system/` e `src/features/design-system/`.

## Funcionalidades entregues

- `Cartao` (`titulo`, `acoes`, `nivelTitulo`, `className`): região nomeada pelo título; sem título nem ações, não há cabeçalho.
- `Botao`: variante `fantasma` e tamanho `icone` (32 px), que exige `aria-label` pelo tipo.
- Ícones `IconeExpandir` e `IconeInsight` em `@/components/icons`.
- Lista de seções extraída para `secoes-design-system.tsx`; nova seção "Cartão" e botões fantasma e só de ícone em `/design-system`.
- `REGISTRY.md` atualizado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system src/features/design-system` | 9 arquivos, 16 testes passando |
| cobertura de `src/components/design-system/**` | 100% linhas, 94,11% branches, 100% funções e statements (`cartao.tsx`: 90,9% branches) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |
| `playwright test design-system.spec.ts` | 9 passando, contra o servidor dev já ativo em :5173 (config temporária com `reuseExistingServer`) |

O E2E ajustou a navegação por teclado (seção `cartao`) e trocou `locator('header')` por `getByRole('banner')`, já que o cabeçalho do cartão tornou o seletor ambíguo.

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-01.01 | `cartao.test.tsx` › "CA-01.01: nomeia a região pelo título e aciona as ações por teclado" |
| CA-01.02 | `cartao.test.tsx` › "CA-01.02: não mostra cabeçalho sem título nem ações" |

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Comparação visual com a referência em DEV (dois temas, 375 e 1280 px) | Não executada |
| Cenário de testes manuais e `test-report.md` (etapa 4) | Não executados |
