# Execução — Tela de login (visual)

Data: 2026-12-19. Plano: [plan.md](plan.md). Implementação em `src/features/autenticacao/`.

## Funcionalidades entregues

- Rota `/login`, fora do `AppShell` (sem menu), com título `Login | FI KPI`.
- Painel da marca (esquerda) com a animação "Traço": o contorno do "fi" se desenha, é preenchido, o pingo amarelo cai e quica e "group by epsa" desliza. Sem anéis após a queda do pingo (pedido do usuário).
- Formulário (direita) com Usuário, Senha (com mostrar/ocultar) e "Entrar", que ainda não faz nada.
- No celular, a marca fica em faixa no topo e o formulário abaixo.
- Sandbox com as três variantes criada, avaliada pelo usuário e removida. Não teve testes, a pedido.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/app src/features/autenticacao` | 3 arquivos, 16 testes passando |
| `npx vitest run --coverage --coverage.include="src/features/autenticacao/**" src/app src/features/autenticacao` | linhas 95% / branches 100% / funções 88,9% / statements 95% |
| `npx playwright test e2e/login.spec.ts` | 3 passando (servidor temporário em outra porta, pois o `playwright.config.ts` exige a 5173, ocupada pelo servidor de desenvolvimento) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |

Capturas conferidas em 1440 px (quadros da animação e tela final) e em 375 px, sem rolagem horizontal.

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-01 | `src/app/router.test.tsx` › "CA-01: abre o login com título na página e na aba, sem o menu lateral" |
| CA-02 | `formulario-login.test.tsx` › "CA-02: tem usuário e senha com preenchimento automático e deixa exibir a senha" |
| CA-03 | `e2e/login.spec.ts` › "CA-03: "Entrar" não navega nem recarrega a página" |
| CA-04 | `e2e/login.spec.ts` › "CA-04: marca ao lado do formulário no computador e empilhados no celular" |
| CA-05 | `e2e/login.spec.ts` › "CA-05: o pingo só aparece depois de cair e, com movimento reduzido, a logo já vem completa" |

Não há `RF-*`: a fonte foi o pedido do usuário.

## Commits

Nenhum ainda.

## Pendências e homologação externa

| ID | Situação |
|---|---|
| Pingo amarelo | Aberta: a logo oficial branca tem o pingo branco; confirmar com a marca |
| Autenticação | Fora do escopo: "Entrar" não autentica; falta spec, contrato HTTP e guard de rotas |
| Testes manuais (SDD 4/5) | Adiados até existir login real |
