# Execução — Campos e sidebar — Select

Data: 2026-12-19. Plano: [plan-02-select.md](plan-02-select.md). Implementação em `src/components/design-system/campo/`, `src/components/ui/select.tsx` e `src/features/design-system/`.

## Funcionalidades entregues

- `ui/select.tsx` gerado pelo CLI do shadcn; única edição: import de `cn` trocado por `@/lib/utils`. O CLI adicionou o pacote espúrio `cn` ao `package.json`, removido.
- `CampoSelecao`: select de escolha única dentro da `MolduraCampo` (`opcoes`, `valor`, `aoMudar`, `orientacao`, `ajuda`, `erro`, `disabled`).
- `OpcaoSelecao`: opção com `icone` opcional e estado desabilitado.
- `MensagemCampo`: ajuda e erro extraídos do `CampoTexto` e compartilhados com o select.
- `setup-tests.ts`: substitutos de `hasPointerCapture`, `setPointerCapture`, `releasePointerCapture` e `scrollIntoView`.
- Exemplos na seção "Campos" de `/design-system`; `REGISTRY.md` atualizado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system/campo src/features/design-system` | 20 passando |
| cobertura de `src/components/design-system/campo/**` | 100% linhas, branches, funções e statements |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |

## Rastreabilidade

| CA | Evidência (teste em `campo-selecao.test.tsx`) |
|---|---|
| CA-02.01 | "CA-02.01: escolhe uma opção por teclado" |
| CA-02.02 | "CA-02.02: mostra a orientação sem valor" |
| CA-02.03 | "CA-02.03: associa o erro" e "CA-02.03: não abre desabilitado" |
| CA-02.04 | "CA-02.04: ignora opção desabilitada" |

Teste extra: rótulo da opção escolhida, ajuda e ícone da opção.

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Comparação visual com a referência em DEV (dois temas, 375 e 1280 px) e cenário de testes manuais (etapa 7 do plano) | Não executados: exigem navegador e login do usuário |
