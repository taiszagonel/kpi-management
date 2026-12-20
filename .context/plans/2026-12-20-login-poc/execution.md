# Execução — Login fixo da POC

Data: 2026-12-20. Fonte: pedido do usuário (sem `RF-*`); plano aprovado em rascunho, resumido nos critérios abaixo.

## Decisões

- Credenciais em `.env` (`VITE_POC_USUARIO`, `VITE_POC_SENHA`), validadas por `src/config/env.ts`; `.env.example` sem valores. **Exceção consciente** à regra de não pôr segredos no bundle: as variáveis `VITE_*` ficam visíveis no JavaScript. Serve só para a POC, com dados fictícios e senha exclusiva. O login definitivo exige backend.
- Sessão: só o indicador `fi-kpi:sessao` no `localStorage`; a senha nunca é gravada.
- Incluído "Sair" no rodapé do menu (não estava no pedido original), para repetir a demonstração.

## Critérios e evidências

| CA | Critério | Teste |
|---|---|---|
| CA-01 | Sem sessão, toda rota leva a `/login` (guardando o destino) | `src/app/autenticacao-rotas.test.tsx` › "sem sessão, %s leva ao login"; E2E `login.spec.ts` |
| CA-02 | Credenciais corretas abrem o destino pedido ou o Dashboard; destino só interno | `autenticacao-rotas.test.tsx`, `utils/sessao.test.ts`, `utils/destino.test.ts`, `formulario-login.test.tsx` |
| CA-03 | Credenciais erradas: "Usuário ou senha inválidos."; vazios: "O campo … é obrigatório" | `formulario-login.test.tsx`, `autenticacao-rotas.test.tsx` |
| CA-04 | Sessão persiste; quem já entrou e abre `/login` vai ao Dashboard | `sessao.test.ts`, `autenticacao-rotas.test.tsx`, E2E (recarregar) |
| CA-05 | "Sair" encerra a sessão e volta ao login | `app-shell.test.tsx`, `autenticacao-rotas.test.tsx`, E2E |
| CA-06 | Sem as variáveis, ninguém entra | `sessao.test.ts` |

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run --coverage` (código novo) | 65 arquivos, 293 testes passando; cobertura do código novo: linhas 95%, branches 93%, funções 93%, statements 96% |
| `npx playwright test` (servidor temporário na porta 5199, pois a 5173 estava ocupada) | 45 passando, 1 falhando: `design-system.spec.ts` › "navega pelas seções por teclado", que **já falhava antes** desta entrega (confirmado no commit anterior) |
| `npm run lint` / `npm run build` | sem erros |

## Ajustes em testes existentes

Testes de rota iniciam com sessão (`iniciarSessao()`); o E2E usa `storageState` com sessão no `playwright.config.ts`; `setup-tests.ts` define credenciais fictícias e limpa o `localStorage` a cada teste; `ajustes-visuais.spec.ts` passou a esperar a tabela (o guard adia a renderização).

## Pendências

- Criar o `.env` local (e, se hospedar, cadastrar as variáveis na hospedagem e gerar o build de novo).
- Testes manuais (SDD 4/5): não executados; exigem o login feito pelo usuário no navegador.
- Falha pré-existente do E2E de teclado do design system.
- Commits: nenhum ainda.
