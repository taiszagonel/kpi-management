# Instruções para agentes

Este arquivo é a fonte única de instruções para qualquer agente de IA (Codex, Claude Code ou outro). `CLAUDE.md` apenas o importa; altere somente aqui.

## Projeto

Frontend do FI KPI: Vite, React e TypeScript, com arquitetura feature-based (`src/features/<domínio>/`). Stack: Tailwind, shadcn/ui, React Router, TanStack Query, Axios, React Hook Form, Zod, Vitest, MSW e Playwright.

## Comandos

- Node `26` (`.nvmrc`).
- `npm run dev`: servidor local em `http://localhost:5173`.
- `npm run test:e2e`: testes E2E (Playwright).
- `npx vitest run`: testes em execução única; `npm run test` inicia o modo watch.
- `npm run test:coverage`: testes com cobertura.
- `npm run test:hooks`: testes dos hooks de agentes em `.context/hooks/` (ficam fora de `npx vitest run`).
- `npm run lint`: ESLint.
- `npm run build`: verificação de tipos com `tsc -b` e build do Vite.

Ao alterar código, rode os testes pertinentes, a cobertura quando aplicável, lint e build antes de concluir; ao alterar `.context/hooks/`, rode também `npm run test:hooks`. Mudanças apenas documentais não exigem testes da aplicação.

## Contexto do projeto: `.context/`

Todo o contexto de desenvolvimento fica em [.context/](.context/README.md):

| Pasta | Conteúdo |
|---|---|
| [.context/rules/](.context/rules/) | Regras obrigatórias para qualquer tarefa |
| [.context/skills/](.context/skills/) | Skills de desenvolvimento, obrigatórias em toda implementação |
| [.context/docs/](.context/docs/) | Documentos de origem (especificações funcionais do negócio) usados na etapa 1 |
| [.context/functional-requirements/](.context/functional-requirements/README.md) | Especificações funcionais das telas (`RF-*`, `PEND-*`, contratos HTTP) |
| [.context/plans/](.context/plans/) | Planos, relatórios de testes manuais e registros de execução, um diretório por entrega |
| [.context/templates/](.context/templates/) | Modelos de spec, plano, execução, cenário e relatório de testes |
| `.context/test-scenarios/` | Cenários de testes manuais por tela |
| `.context/design-refs/` | Referências visuais |

## Regras obrigatórias

Antes de editar, leia e siga as regras de `.context/rules/`:

- [folder-structure.md](.context/rules/folder-structure.md): onde cada arquivo novo ou movido deve ficar.
- [code-limits.md](.context/rules/code-limits.md): idioma, limites de tamanho, tipagem, testes e cobertura.
- [routing.md](.context/rules/routing.md): rotas finas e arquivos a atualizar ao criar uma rota.
- [http-and-data.md](.context/rules/http-and-data.md): endpoints, clientes HTTP, DTOs, MSW, tokens do design system e componentes compartilhados.
- [icons.md](.context/rules/icons.md): ícones `lucide-react` via `@/components/icons`; import direto só em `components/ui/`.
- [design-system.md](.context/rules/design-system.md): tokens, tipografia, componentes base e a página `/design-system`.

## Skills obrigatórias

Toda nova implementação ou correção no frontend deve usar as skills de `.context/skills/`. Antes de escrever código, leia o `SKILL.md` de cada skill pertinente e, quando indicado, os arquivos da pasta `references/` dela.

| Trabalho | Skill |
|---|---|
| Requisitos funcionais de uma tela a partir de `.context/docs/` | [documentar-requisitos-tela](.context/skills/documentar-requisitos-tela/SKILL.md) |
| Código JavaScript ou TypeScript | [javascript-typescript](.context/skills/javascript-typescript/SKILL.md) |
| Código da aplicação React e padrões gerais | [react-code-standards](.context/skills/react-code-standards/SKILL.md) |
| Componentes, hooks ou telas React | [react-development](.context/skills/react-development/SKILL.md) |
| Comportamento novo ou corrigido em React | [react-test-first](.context/skills/react-test-first/SKILL.md) |
| Plano de implementação a partir da spec de uma tela | [implementation-plan](.context/skills/implementation-plan/SKILL.md) |
| Cenário de testes manuais de uma tela | [screen-test-scenarios](.context/skills/screen-test-scenarios/SKILL.md) |
| Mensagem de commit, antes de cada commit (sugestão e validação) | [conventional-commits](.context/skills/conventional-commits/SKILL.md) |

Cenários de testes manuais ficam em `.context/test-scenarios/<modulo>/<tela>/` e só podem ser executados em DEV ou QA, nunca em PRD (hosts em [bloco-ambiente.md](.context/skills/screen-test-scenarios/references/bloco-ambiente.md)).

## Commits

Todo commit segue o [Conventional Commits](https://www.conventionalcommits.org/) com os tipos `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `ci`, `style`, `build`, `ops` e `revert`: `<tipo>(<escopo>): <descrição>`, com tipo e escopo em inglês e minúsculas e descrição em português, no presente do indicativo, sem ponto final e com cabeçalho de até 72 caracteres. Antes de **cada** commit, aplique a skill [conventional-commits](.context/skills/conventional-commits/SKILL.md): sugira a mensagem a partir do diff, valide-a e só faça o commit quando o usuário pedir.

A validação é automática nos dois lados:

- **Agentes:** o hook `commit-check` ([.context/hooks/](.context/hooks/README.md#validação-de-commits)) bloqueia o `git commit` com `-m` fora do padrão e devolve os erros e uma sugestão. Corrija a mensagem e repita; nunca contorne o hook.
- **Devs:** o hook `commit-msg` do git, em `.githooks/`, recusa a mensagem fora do padrão. Ative uma vez por clone: `git config core.hooksPath .githooks`.

## Fluxo SDD

1. **Especificação:** localize a tela pelo [índice de requisitos](.context/functional-requirements/README.md) e leia o documento da tela, os relacionados afetados, o contrato `endpoints-*.md` e o `decisoes-aprovadas.md`, quando existirem. Sem documento, use a skill [documentar-requisitos-tela](.context/skills/documentar-requisitos-tela/SKILL.md) a partir de `.context/docs/`.
2. **Plano:** para entregas com mais de uma etapa, use a skill [implementation-plan](.context/skills/implementation-plan/SKILL.md) para criar `.context/plans/AAAA-MM-DD-<tela>/plan.md` (ou vários `plan-NN-<entrega>.md` com um `README.md` de índice, em telas complexas) a partir do [modelo](.context/templates/plan.md). Cada `RF-*` do escopo tem critério de aceite, e cada critério tem ao menos um teste.
3. **Implementação:** siga as regras e skills acima, com testes primeiro.
4. **Testes manuais automatizados:** com a skill [screen-test-scenarios](.context/skills/screen-test-scenarios/SKILL.md), gere o cenário de testes da tela em `.context/test-scenarios/<modulo>/<tela>/cenario-testes.md`, cobrindo todas as ações que um usuário real pode realizar, e execute-o no Chrome. **Somente em DEV ou QA, nunca em PRD.** O login no sistema é feito pelo usuário quando o agente abrir o navegador; o agente nunca digita credenciais. Ao final, escreva `.context/plans/AAAA-MM-DD-<tela>/test-report.md` ([modelo](.context/templates/test-report.md)): resumo, erros encontrados, testes não executados e o motivo, sugestões.
5. **Execução:** registre em `.context/plans/AAAA-MM-DD-<tela>/execution.md` os `RF-*` validados (inclusive pelos testes manuais), a verificação executada, as pendências e os commits da entrega.

Os commits de qualquer etapa seguem a seção [Commits](#commits): o código da etapa 3 em `feat`, `fix`, `refactor` ou `test`, e os documentos das etapas 1, 2, 4 e 5 em `docs`, com o escopo da tela.

## Rastreio do fluxo

Anuncie no terminal, em uma linha própria, cada etapa do SDD e cada skill aplicada, para que o usuário confira se o fluxo está sendo seguido:

- Ao iniciar uma etapa, antes de qualquer outra ação dela: `▶ SDD 1/5 Especificação: <spec>`, `▶ SDD 2/5 Plano: <entrega>`, `▶ SDD 3/5 Implementação: <plano ou tarefa>`, `▶ SDD 4/5 Testes manuais: <tela>` ou `▶ SDD 5/5 Execução: <entrega>`.
- Ao aplicar uma skill: `▶ Skill do projeto: <nome>` (de `.context/skills/`) ou `▶ Skill: <nome>` (nativa do agente).
- Ao pular uma etapa: `⏭ SDD <n>/5 <Etapa> pulada: <motivo>` (por exemplo, "mudança apenas documental").
- Antes de um commit: `▶ Skill do projeto: conventional-commits`, seguido da mensagem sugerida.

O hook de [.context/hooks/](.context/hooks/README.md), registrado no Claude Code e no Codex, exibe as mesmas linhas automaticamente quando o agente lê ou escreve os arquivos do fluxo; o hook de commits exibe `✔ Commit no padrão Conventional Commits: …` ou `✖ Commit bloqueado: …`. Anuncie mesmo assim, porque o hook não detecta o início das etapas 3 e 4, nem as etapas puladas.

Os `RF-*` orientam a implementação e os testes. Não invente comportamento: itens `PEND-*`, inferências e conflitos devem ser esclarecidos com o usuário, e a decisão é registrada em `decisoes-aprovadas.md`, ao lado da spec. Se não houver documento da tela, peça esclarecimento antes de decidir. Ao concluir uma alteração funcional de tela, informe os `RF-*` validados e as pendências.
