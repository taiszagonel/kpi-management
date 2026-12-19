# Hooks de agentes e do git

Dois mecanismos, ambos testados por `npm run test:hooks`:

- [Rastreio do fluxo SDD](#rastreio-do-fluxo-sdd) (`sdd-trace`): só observação.
- [Validação de commits](#validação-de-commits) (`commit-check` e `commit-msg`): bloqueia mensagens fora do Conventional Commits.

## Rastreio do fluxo SDD

O `sdd-trace.mjs` é um hook `PreToolUse` compartilhado pelo Claude Code e pelo Codex. A cada chamada de ferramenta, ele procura caminhos do fluxo SDD nos argumentos e exibe no terminal o que a chamada evidencia. Ele é somente de observação: nunca bloqueia, nunca altera a chamada e sempre termina com código 0.

| Arquivo | Papel |
|---|---|
| `classificar-chamada.mjs` | Função pura `classificarChamada(nomeFerramenta, entrada)` que transforma a chamada em mensagens. |
| `sdd-trace.mjs` | Ponto de entrada do hook: lê o stdin, deduplica por sessão e imprime `{"systemMessage": "..."}`. |
| `vitest.config.mjs` | Config isolada dos testes (`npm run test:hooks`), sem o setup da aplicação. |

## O que é detectado

| Chamada | Mensagem |
|---|---|
| Ferramenta `Skill` (Claude Code) | `▶ Skill: <nome>` |
| Qualquer arquivo em `.context/skills/<nome>/` | `▶ Skill do projeto: <nome>` |
| Outro `skills/<nome>/SKILL.md` (por exemplo `~/.codex/skills`) | `▶ Skill: <nome>` |
| `.context/rules/<arquivo>.md` | `▶ Regra: <arquivo>` |
| `.context/design-refs/<imagem>` | `▶ Referência visual: <imagem>` |
| `.context/functional-requirements/**.md` | `▶ SDD 1/5 Especificação: <caminho>` |
| Escrita de `.context/plans/<entrega>/plan*.md` ou `README.md` | `▶ SDD 2/5 Plano: <entrega>` |
| Escrita em `src/` | `▶ SDD 3/5 Implementação` |
| Escrita em `.context/test-scenarios/<modulo>/<tela>/` ou de `test-report.md` | `▶ SDD 4/5 Testes manuais: <tela ou entrega>` |
| Escrita de `.context/plans/<entrega>/execution.md` | `▶ SDD 5/5 Execução: <entrega>` |

Nas leituras, o hook varre todo o `tool_input`, o que cobre o `file_path` do Read do Claude e os comandos de shell dos dois agentes (`cat`, `Get-Content`). Nas escritas (`Write`, `Edit`, `MultiEdit`, `NotebookEdit` e `apply_patch`), ele considera só os caminhos escritos: os campos `file_path` e `notebook_path` e os cabeçalhos `*** Add/Update/Delete File:` e `*** Move to:` do patch do Codex. O conteúdo escrito nunca vira mensagem. A escrita em `src/` só conta quando o arquivo está dentro do `cwd` da chamada (a raiz do projeto). Caminhos com `\` são normalizados, e a simples leitura de um plano não indica a etapa. Cada mensagem aparece uma vez por sessão; o estado fica em `<tmp do sistema>/sdd-trace-<session_id>.json`.

## Registro

- **Claude Code:** `.claude/settings.json`, que é versionado. Vale para sessões abertas no projeto.
- **Codex:** `.codex/hooks.json`. O projeto precisa estar confiável no Codex, e o hook novo ou alterado precisa ser aprovado em `/hooks` antes de rodar.

## Limites

- O hook mostra o que o agente leu e escreveu, não se ele seguiu o conteúdo. A conformidade é comprovada pelo `execution.md` de cada entrega.
- Escritas feitas pelo shell (`cat >`, `Set-Content`) não indicam etapa, e menções incidentais em comandos (`git add .context/rules/x.md`) geram mensagem.
- Escritas fora de `src/` (por exemplo `e2e/` e arquivos de configuração) não indicam a etapa 3.
- O início das etapas 3 e 4 e as etapas puladas dependem do anúncio do próprio agente, conforme a seção "Rastreio do fluxo" do [AGENTS.md](../../AGENTS.md).

## Validação de commits

Aplica as regras da skill [conventional-commits](../skills/conventional-commits/SKILL.md) em dois pontos de entrada que compartilham o mesmo validador.

| Arquivo | Papel |
|---|---|
| `mensagem-commit.mjs` | Função pura `validarMensagemCommit(mensagem)`: devolve `{ valida, erros, sugestao }`. A sugestão só existe quando a correção é mecânica (maiúsculas, espaços, ponto final, escopo em kebab-case, sinônimos como `feature` → `feat`). |
| `extrair-commit.mjs` | Função pura `extrairMensagemDoComando(comando)`: lê a mensagem de `-m`/`--message` (vários `-m` viram parágrafos), do heredoc do Bash ou da here-string do PowerShell. |
| `commit-check.mjs` | Hook `PreToolUse` dos agentes. Mensagem inválida: `permissionDecision: "deny"` com os erros e a sugestão, e `✖ Commit bloqueado: …` no terminal. Mensagem válida: `✔ Commit no padrão Conventional Commits: <cabeçalho>`. Sempre termina com código 0. |
| `commit-msg.mjs` | Hook `commit-msg` do git, chamado por [`.githooks/commit-msg`](../../.githooks/commit-msg). Ignora comentários (`#`) e o diff do `--verbose`; mensagem inválida termina com código 1 e os erros no stderr. |

### Registro

- **Claude Code:** `.claude/settings.json`, matcher `Bash|PowerShell`.
- **Codex:** `.codex/hooks.json`, ao lado do `sdd-trace`. Aprove o hook em `/hooks` depois da mudança. O comando em lista (`['bash', '-lc', '<script>']`) é aceito.
- **Git (devs):** uma vez por clone, `git config core.hooksPath .githooks`.

### Limites

- Só `git commit` em posição de comando (início de linha ou depois de `;`, `&`, `|`, `(`, `{`) é lido; menções em texto não disparam. Uma linha que começa com `git commit -m` dentro de um heredoc que grava arquivo é validada como se fosse executada.
- Mensagens que dependem do shell (`-m "$MSG"`, `$(…)` fora de heredoc), `-F <arquivo>` e commits pelo editor não são lidos pelo hook do agente; o hook do git cobre esses casos quando ativo.
- `Merge …`, `fixup! …`, `squash! …` e `amend! …` são aceitos sem validação.
- No Linux e no macOS, `.githooks/commit-msg` precisa do bit de execução no índice: `git add --chmod=+x .githooks/commit-msg`.
