# Plano de implementação — Tela de login (visual)

Data: 2026-12-19. Situação: executado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Tela `/login` só visual, com usuário e senha, dividida em painel da marca (esquerda, animado) e formulário (direita). A animação é a variante A ("Traço") escolhida numa sandbox com três variantes, já removida. Fora: autenticação, HTTP, sessão, proteção de rotas, "esqueci a senha" e "lembrar-me". Fonte: pedido do usuário; não há `RF-*`.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- Reutilizados: `CampoTexto`, `Botao`, `VERSOES_LOGO`, `TituloPagina`, tokens (`bg-sidebar`, `text-titulo-pagina`) e ícones de `@/components/icons`.
- O componente `Logo` carrega o SVG como imagem e não permite animar as partes; os traçados do "fi" ficam na feature, sem alterar o componente compartilhado.
- A rota fica fora do `AppShell` (login não tem menu).

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Animação | Variante A; sem os anéis após a queda do pingo | CA-05 | Decidido |
| Botão "Entrar" | Não faz nada (só visual) | CA-03 | Decidido (padrão do plano) |
| Mostrar/ocultar senha | Incluído | CA-02 | Decidido (padrão do plano) |
| Pingo amarelo | A logo oficial branca tem o pingo branco; a animação o pinta de amarelo | CA-05 | Aberta: confirmar com a marca |

## 5. Arquitetura e reutilização

`src/features/autenticacao/` (`PaginaLogin`, painel da marca, formulário, campo de senha, traçados e CSS da animação), `app/routes/login.tsx`, `paths.login`, rota fora do `RootRoute`, ícones `IconeMostrarSenha` e `IconeOcultarSenha`.

## 6. HTTP, rotas e persistência

Não se aplica. Rota `/login`, pública e sem menu.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Em `/login`, a página e a aba mostram o título e não há menu lateral | `src/app/router.test.tsx` › "CA-01: …" | Integração |
| CA-02 | Usuário e Senha têm rótulo e preenchimento automático; a senha começa oculta e pode ser exibida | `formulario-login.test.tsx` › "CA-02: …" | Componente |
| CA-03 | "Entrar" não navega nem recarrega a página | `e2e/login.spec.ts` › "CA-03: …" | E2E |
| CA-04 | 1280 px: marca à esquerda e formulário à direita; 375 px: empilhados, sem rolagem horizontal | `e2e/login.spec.ts` › "CA-04: …" | E2E |
| CA-05 | A animação começa sem o pingo e termina com a logo completa; com movimento reduzido, a logo já aparece completa | `e2e/login.spec.ts` › "CA-05: …" | E2E |

## 8. Sequência de implementação

Testes (vermelho) → feature, rota e ícones → remoção da sandbox → regras (`folder-structure.md`, `routing.md`) → verificação e capturas.

## 9. Definição de conclusão

Testes relacionados passando, cobertura ≥ 80% do código novo, `npm run lint` e `npm run build` sem erros, `execution.md` preenchido.
