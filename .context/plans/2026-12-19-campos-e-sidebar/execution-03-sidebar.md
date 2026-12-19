# Execução — Campos e sidebar — Sidebar

Data: 2026-12-19. Plano: [plan-03-sidebar.md](plan-03-sidebar.md). Implementação em `src/components/layouts/`, `src/components/design-system/logo*`, `src/styles/` e `src/features/design-system/`.

## Funcionalidades entregues

- `BarraLateral` (`itens`, `recolhida`, `nome`, `aoAlternar`, `aoNavegar`), `ItemNavegacao`, `SubitemNavegacao`, `GrupoNavegacao` (colapsável expandida; painel `Popover` recolhida), `ContadorNavegacao` (99+; recolhida vira ponto com texto para leitor de tela), `DicaNome` (tooltip ao recolher), `LinkNavegacao` e `TopoBarra`.
- `GavetaNavegacao` (Dialog): abre pelo botão da barra fina do celular, fecha com Esc e ao navegar; o foco volta ao botão.
- `useBarraRecolhida`: `localStorage` (`fi-kpi:barra-recolhida`), validado com Zod; inválido ou indisponível vale expandida.
- `nav-config.tsx` (`criarItensMenu`); `AppShell` troca o cabeçalho pela sidebar; `exibirDesignSystem` passa de `criarRotas` ao `RootRoute` e ao `AppShell`.
- `Logo` com `reduzido` e SVGs `logo-fi-branco.svg` e `logo-fi-preto.svg` (os três traçados originais, `viewBox` justo).
- Tokens `sidebar`, `sidebar-foreground`, `sidebar-muted-foreground`, `sidebar-accent` e `sidebar-border` nos dois temas (novo derivado `--derivado-cinza-escuro-sidebar` no tema escuro) e pares de contraste AA.
- `ui/`: dialog, popover, tooltip, collapsible e button (dependência do dialog) gerados pelo CLI; única edição: import de `cn`. O CLI adicionou o pacote espúrio `cn` ao `package.json`, removido.
- `setup-tests.ts`: substituto de `ResizeObserver`.
- `/design-system`: seção "Barra lateral" (expandida e recolhida, com contadores e grupo) e logos reduzidos na seção "Logo"; `REGISTRY.md` e regras atualizados.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/layouts src/components/design-system/logo src/app src/features/design-system` | 14 arquivos, 33 testes passando |
| cobertura de `src/components/layouts/**`, `logo*` e `secao-barra-lateral.tsx` | 95,45% statements, 98,03% branches, 92,85% funções, 95,23% linhas (`gaveta-navegacao.tsx` só no E2E) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros (aviso de chunk acima de 500 kB) |
| `playwright test` (todos os arquivos de `e2e/`) | 13 passando, contra o servidor dev já ativo em :5173 (config temporária com `reuseExistingServer`) |

Ajustes em testes existentes: `app-shell.test.tsx` (dependia do cabeçalho), `pagina-design-system.test.tsx` (roteador e 9 seções), `secao-logo.test.tsx` (7 logos) e, no E2E, a navegação por teclado (seção `barra-lateral`) e o caso do tema, que passou a checar a navegação "Principal" em vez do `banner`.

## Rastreabilidade

| CA | Evidência |
|---|---|
| CA-03.01 | `barra-lateral.test.tsx` › "CA-03.01: marca o item da rota atual" |
| CA-03.02 | `barra-lateral.test.tsx` › "CA-03.02: mantém os nomes ao recolher" |
| CA-03.03 | `grupo-navegacao.test.tsx` › "abre por teclado e atualiza aria-expanded" e "abre o painel quando recolhida" |
| CA-03.04 | `e2e/barra-lateral.spec.ts` › "mantém a escolha ao recarregar" e `use-barra-recolhida.test.ts` › "ignora valor inválido" |
| CA-03.05 | `e2e/barra-lateral.spec.ts` › "fecha a gaveta com Esc e ao navegar" |
| CA-03.06 | `router.test.tsx` › "CA-03.06: não mostra o design system no menu em produção" |
| CA-03.07 | `logo.test.tsx` › "CA-03.07: usa a versão reduzida…" e `app-shell.test.tsx` › "CA-03.07: troca o logo ao recolher" |

Testes extras: contador limitado a 99+, menu com design system fora de produção, links de exemplo da seção que não navegam. Risco real descoberto: o `asChild` do tooltip descartava a classe do `NavLink` (função); corrigido com `LinkNavegacao`, que recebe a classe como texto.

Conferência visual feita por captura em DEV (1280 px, tema claro; 375 px com a gaveta aberta): layout coerente com a referência.

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Comparação visual completa com a referência no tema escuro da página | Não executada |
| Cenário de testes manuais e `test-report.md` (etapa 4) | Não executados |
| Seletor do topo ("Task manager") e arrastar itens | Fora do escopo, como no plano |
