# Execução — Campos e sidebar — Input de texto

Data: 2026-12-19. Plano: [plan-01-campo-texto.md](plan-01-campo-texto.md). Implementação em `src/components/design-system/campo/` e `src/features/design-system/`.

## Funcionalidades entregues

- `MolduraCampo`: rótulo dentro da borda, elemento no fim, foco destacado na moldura inteira (`focus-within`, token `ring`) e borda `destructive` com erro.
- `CampoTexto`: `<input>` nativo com props nativas (compatível com `register`), `ajuda`, `erro` (`aria-invalid`, `aria-describedby`, `role="alert"`) e `fim`.
- Altura `controle-campo` (3,5 rem) em `tema.css` e no `cn`.
- Seção "Campos" em `/design-system` (normal, elemento no fim, ajuda, erro, desabilitado); `REGISTRY.md` atualizado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/design-system src/components/design-system` | passando (contagem de links da navegação ajustada de 7 para 8) |
| cobertura de `src/components/design-system/campo/**` | 100% linhas, branches, funções e statements |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |
| `playwright test campos design-system` | 10 passando, contra o servidor dev já ativo em :5173 (config temporária com `reuseExistingServer`) |

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-01.01 | `campo-texto.test.tsx` › "CA-01.01: foca o campo pelo rótulo" |
| CA-01.02 | `campo-texto.test.tsx` › "CA-01.02: associa a mensagem de erro" |
| CA-01.03 | `e2e/campos.spec.ts` › "CA-01.03: destaca a moldura no foco" |
| CA-01.04 | `campo-texto.test.tsx` › "CA-01.04: não aceita digitação desabilitado" |

Teste extra (ajuda e elemento no fim), para cobrir os ramos de `ajuda` e `fim`.

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Comparação visual com a referência (dois temas, 375 e 1280 px) | Não executada |
| Cenário de testes manuais e `test-report.md` (etapa 4) | Não executados: exigem o navegador e a sessão do usuário |
