# Execução — Design system — Marca FI Group e página `/design-system`

Data: 2026-12-19. Plano: [plan.md](plan.md). Fonte: guia da marca em `.context/design-refs/`. Sem spec funcional: critérios `DS-*` do plano (etapa 1 do SDD pulada).

## `DS-*` validados

| DS | Validação |
|---|---|
| DS-01 | `router.test.tsx` (título na página e na aba; rota ausente em produção) |
| DS-02 | E2E "mostra as cores, os gradientes e a fonte da marca" |
| DS-03 | E2E "mostra todos os tokens no tema claro/escuro"; `tokens.test.ts` |
| DS-04 | E2E "todos os pares… passam no AA" nos dois temas; `contraste.test.ts` |
| DS-05 | `seletor-tema.test.tsx`, `pagina-design-system.test.tsx`; E2E "troca só a área" |
| DS-06 | E2E "navega pelas seções por teclado" e "não rola na horizontal em 375 e 1280 px"; `pagina-design-system.test.tsx` (links) |
| DS-07 | `secao-botoes.test.tsx` |
| DS-08 | `logo.test.tsx`, `secao-logo.test.tsx` |

## Verificação

- Vitest dos arquivos tocados (`src/features/design-system`, `src/components/design-system`, `src/app`): 19 testes passando; cobertura do código novo: 100% linhas, funções e statements, 94,11% branches.
- E2E `e2e/design-system.spec.ts`: 9 passando, rodados contra o servidor de desenvolvimento já ativo na porta 5173 (a configuração exige porta livre e o servidor não era do agente, então não foi encerrado).
- `npm run lint` e `npm run build`: sem erros. Suíte inteira não rodada, conforme o plano.
- Comparação visual: tema claro conferido por captura de tela. O escuro foi coberto pelos testes E2E de valores e contraste, sem revisão visual.

## Desvios e riscos

- `Logo` e seu teste foram escritos juntos, sem registrar a falha antes (ciclo vermelho não observado).
- Extras além dos testes do plano: `tokens.test.ts` (leitura de cor por canvas), `pagina-design-system.test.tsx` (risco de a página quebrar) e um stub de `getContext` em `src/testing/setup-tests.ts`, pois o jsdom não implementa canvas.
- Valores derivados ajustados: `grafico-2/3/5` do tema claro escurecidos (amarelo `#b07800`, lilás `#7d7d96`, `#8a5a00`) porque amarelo e lilás puros não chegam a 3:1 sobre o cartão. Não constam no guia.
- `Logo` recorta o `viewBox` com `<svg><image>` (SVGs originais intactos).

- Pós-entrega, a pedido do usuário: o cabeçalho do `AppShell` passou a usar o `Logo` na versão `azul` (antes fora do escopo), com `app-shell.test.tsx`.

## Pendências

- `informacao` (azul funcional): mantida, passa no AA nos dois temas; o usuário ainda não confirmou a decisão.
- Century Gothic: trocar a Jost quando houver licença web.
- Sem commits; aguardando o pedido do usuário.
