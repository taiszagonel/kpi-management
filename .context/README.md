# .context — contexto de desenvolvimento orientado a especificação (SDD)

Esta pasta reúne tudo o que um agente de IA (Claude Code, Codex ou outro) ou um dev precisa para implementar no frontend. É independente de provedor: `AGENTS.md` e `CLAUDE.md`, na raiz, apenas apontam para cá.

| Pasta | Conteúdo | Quando usar |
|---|---|---|
| [rules/](rules/) | Regras que valem para qualquer tarefa: estrutura de pastas, limites de código, rotas, HTTP e dados, ícones e design system. | Sempre, antes de editar. |
| [skills/](skills/) | Skills de desenvolvimento (`SKILL.md` + `references/`). | Obrigatórias em toda implementação de frontend. |
| docs/ | Documentos de origem do negócio (especificações funcionais, atas, protótipos descritos), que alimentam a skill `documentar-requisitos-tela`. | Na etapa 1, ao criar ou atualizar uma spec. |
| [functional-requirements/](functional-requirements/README.md) | Especificações funcionais das telas (`RF-*`, `PEND-*`, decisões aprovadas e contratos `endpoints-*.md`). | Antes de implementar ou alterar uma tela. |
| plans/ | Um diretório por entrega, com `plan.md` (o que será feito), `test-report.md` (resultado dos testes manuais automatizados) e `execution.md` (o que foi entregue e validado). | Ao planejar, testar e concluir uma entrega. |
| test-scenarios/ | Cenários de testes manuais por tela (`<modulo>/<tela>/cenario-testes.md`), gerados e executados pela skill `screen-test-scenarios`. Execução somente em DEV ou QA, nunca em PRD. | Ao validar uma tela implementada no navegador. |
| design-refs/ | Referências visuais. A leitura aparece no terminal como `▶ Referência visual: <imagem>`. | Ao implementar ou revisar o visual de um componente ou tela: abra a imagem antes de escrever código e compare o resultado com ela. |
| [hooks/](hooks/README.md) | Hook `sdd-trace`, que exibe no terminal do Claude Code e do Codex a etapa do SDD, a skill e a regra em uso, e hooks `commit-check` e `commit-msg`, que validam as mensagens de commit. | Ao conferir se o agente segue o fluxo, ao ajustar o rastreio ou a validação de commits. |
| [templates/](templates/) | Modelos de especificação, plano, execução, cenário e relatório de testes, e o guia rápido do fluxo. | Ao criar um documento novo. |

## Fluxo SDD

1. **Especificação** — localize a tela em [functional-requirements/](functional-requirements/README.md). Se não existir documento, crie-o com a skill [documentar-requisitos-tela](skills/documentar-requisitos-tela/SKILL.md) a partir de `docs/` e do [modelo](templates/functional-requirement.md), e valide com o negócio antes de implementar. `PEND-*` não se resolve por suposição: registre a decisão do usuário em `decisoes-aprovadas.md`, ao lado da spec.
2. **Plano** — com a skill [implementation-plan](skills/implementation-plan/SKILL.md), crie `plans/AAAA-MM-DD-<tela>/plan.md` (ou vários `plan-NN-<entrega>.md` e um `README.md` de índice, em telas complexas) a partir de [templates/plan.md](templates/plan.md). Cada critério de aceite aponta para os `RF-*` e para os testes que o comprovam.
3. **Implementação** — aplique as [rules](rules/) e as [skills](skills/) pertinentes, com testes primeiro (`react-test-first`).
4. **Testes manuais automatizados** — com a skill [screen-test-scenarios](skills/screen-test-scenarios/SKILL.md), gere o cenário da tela em `test-scenarios/<modulo>/<tela>/cenario-testes.md` (todas as ações que um usuário real pode realizar) e execute-o no Chrome, **somente em DEV ou QA, nunca em PRD**. O login é feito pelo usuário quando o agente abrir o navegador. Registre o resultado em `plans/AAAA-MM-DD-<tela>/test-report.md`, a partir de [templates/test-report.md](templates/test-report.md): resumo, erros, testes não executados e motivo, sugestões.
5. **Execução** — registre em `plans/AAAA-MM-DD-<tela>/execution.md`, a partir de [templates/execution.md](templates/execution.md), os `RF-*` validados (inclusive pelos testes manuais), a cobertura, os comandos executados, as pendências restantes e os commits da entrega.

Em qualquer etapa, cada commit passa pela skill [conventional-commits](skills/conventional-commits/SKILL.md): mensagem sugerida a partir do diff e validada pelos hooks (veja [AGENTS.md](../AGENTS.md#commits)).

## Convenções

- Nomes de pastas desta estrutura em inglês; conteúdo dos documentos em português.
- Specs descrevem comportamento e permanecem estáveis; planos e execuções são registros de uma entrega e não alteram a spec. Mudança de regra se registra na spec (ou em `decisoes-aprovadas.md`).
- Links entre documentos são relativos.
- Commits no padrão Conventional Commits: tipo e escopo em inglês, descrição em português (`docs(equipamentos): registra o plano de implementação`).
