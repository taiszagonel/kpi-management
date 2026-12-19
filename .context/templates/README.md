# Templates e guia rápido do fluxo SDD

Modelos usados em cada etapa do fluxo SDD (Spec-Driven Development) e um resumo de como conduzi-lo com um agente de IA. A referência completa está em [AGENTS.md](../../AGENTS.md) e em [.context/README.md](../README.md).

## Modelos

| Modelo | Etapa | Destino |
|---|---|---|
| [functional-requirement.md](functional-requirement.md) | 1. Especificação | `.context/functional-requirements/<modulo>/<tela>/` |
| [plan.md](plan.md) | 2. Plano | `.context/plans/AAAA-MM-DD-<tela>/plan.md` |
| [test-scenario.md](test-scenario.md) | 4. Testes manuais | `.context/test-scenarios/<modulo>/<tela>/cenario-testes.md` |
| [test-report.md](test-report.md) | 4. Testes manuais | `.context/plans/AAAA-MM-DD-<tela>/test-report.md` |
| [execution.md](execution.md) | 5. Execução | `.context/plans/AAAA-MM-DD-<tela>/execution.md` |

## Fluxo resumido

Cada etapa produz um artefato que alimenta a seguinte. **O fluxo não é automático:** cada etapa começa com um pedido ao agente, e ele para nos pontos que exigem decisão humana.

| # | Etapa | Como pedir | O que sai | Ponto de participação |
|---|---|---|---|---|
| 1 | Especificação | "Documente/revise a spec da tela X" | Spec com `RF-*`; decisões em `decisoes-aprovadas.md` | Responder `PEND-*`, inferências e conflitos |
| 2 | Plano | "Crie o plano de implementação da tela X" | `plan.md` (ou índice + `plan-NN-*.md`), com critério de aceite por `RF-*` e teste por critério | Responder pendências e aprovar o plano |
| 3 | Implementação | "Implemente o plano `<caminho>`" | Código com testes primeiro; testes, lint e build verdes | Revisar o resultado |
| 4 | Testes manuais | "Gere e execute o cenário de testes da tela X em QA" | `cenario-testes.md` e `test-report.md` | Fazer o login no navegador; confirmar o ambiente (DEV ou QA, **nunca PRD**) |
| 5 | Execução | "Registre a execução da tela X" | `execution.md` com `RF-*` validados, pendências e commits | — |

Em qualquer etapa, peça "Faça o commit" ou "Sugira a mensagem de commit": o agente aplica a skill [conventional-commits](../skills/conventional-commits/SKILL.md), sugere a mensagem a partir do diff e o hook `commit-check` barra mensagens fora do padrão.

Rastreabilidade:

```
RF-* (spec) → critério de aceite (plano) → teste (código) → cenário manual → test-report → execution
                     ↑
        PEND-* respondido → decisoes-aprovadas.md
```

## Dica: um modelo para planejar e outro para executar

Planejar exige mais raciocínio; executar um plano bem escrito, menos. Por isso o time usa um modelo mais forte nas etapas de planejamento e um mais econômico na implementação:

| Ferramenta | Planejamento (etapas 1 e 2) | Execução (etapa 3) |
|---|---|---|
| Claude Code | Opus 5.5 | Sonnet 5.5 |
| Codex | GPT 6.1 Sol | GPT 6.1 Terra |

Em ambas as ferramentas, troque o modelo entre as etapas e **comece uma conversa nova antes de executar**. Assim a implementação parte só do plano, das regras e das skills, o que também prova que o plano é autossuficiente.

### Claude Code

```
/model opus
> Crie o plano de implementação da tela X
  (responda as pendências; o plano é salvo)
/clear
/model sonnet
> Implemente o plano .context/plans/AAAA-MM-DD-x/plan.md
```

> Evite `/model opusplan` neste fluxo: ele usa Opus apenas no *plan mode*, onde o agente não grava arquivos, e a skill `implementation-plan` precisa gravar `plan.md` e `decisoes-aprovadas.md`.

### Codex

```
/model            (selecione GPT 6.1 Sol)
> Crie o plano de implementação da tela X
  (responda as pendências; o plano é salvo)
/new
/model            (selecione GPT 6.1 Terra)
> Implemente o plano .context/plans/AAAA-MM-DD-x/plan.md
```

O modelo também pode ser definido ao abrir a sessão, com `codex --model <id-do-modelo>`. Use o identificador exato que aparece na lista do `/model`.

## Acompanhar o fluxo no terminal

Durante a sessão, o terminal mostra qual etapa do SDD, qual skill e qual regra o agente está usando. Assim dá para conferir se ele segue o fluxo, por exemplo se leu as regras e a skill antes de implementar ou se pulou o plano.

```
▶ SDD 1/5 Especificação: autenticacao/login/login.md
▶ Regra: folder-structure · ▶ Regra: code-limits
▶ Skill do projeto: implementation-plan
▶ SDD 2/5 Plano: 2026-11-05-login
▶ Skill do projeto: react-test-first
▶ SDD 3/5 Implementação
▶ SDD 4/5 Testes manuais: autenticacao/login
▶ SDD 5/5 Execução: 2026-11-05-login
⏭ SDD 4/5 Testes manuais pulada: mudança apenas documental
▶ Skill do projeto: conventional-commits
✔ Commit no padrão Conventional Commits: feat(login): adiciona a tela de login
```

As linhas vêm de duas fontes, com o mesmo formato:

| Fonte | O que mostra | Onde fica |
|---|---|---|
| **Hook automático** `sdd-trace` | Linhas geradas quando o agente lê ou escreve os arquivos do fluxo. Cada linha aparece uma vez por sessão. | [.context/hooks/](../hooks/README.md), registrado em `.claude/settings.json` e `.codex/hooks.json` |
| **Anúncio do agente** | O início de cada etapa (inclusive as etapas 3 e 4, que o hook não detecta sozinho), as skills aplicadas e as etapas puladas, com o motivo | Seção "Rastreio do fluxo" do [AGENTS.md](../../AGENTS.md) |

### Como ativar

- **Claude Code:** não exige nada. O hook vale para qualquer sessão aberta no projeto.
- **Codex:** o projeto precisa estar confiável e o hook precisa ser aprovado uma vez em `/hooks`. Ele deve ser aprovado de novo sempre que `.codex/hooks.json` mudar.

### Como interpretar

- Uma etapa sem a linha correspondente indica que o agente a pulou sem avisar. Peça a ele que justifique ou que volte à etapa.
- Uma linha `▶ SDD 3/5 Implementação` antes de `▶ SDD 2/5 Plano` indica código escrito sem plano.
- As linhas mostram o que o agente **leu e escreveu**, não se ele seguiu o conteúdo. A conformidade continua sendo comprovada pelos testes e pelo `execution.md`.
- Limitações conhecidas (escritas pelo shell, escritas fora de `src/`, menções incidentais em comandos) estão em [.context/hooks/README.md](../hooks/README.md#limites).

Testes do hook: `npm run test:hooks`.

## Ideia futura: orquestração com um comando

Ainda não implementado. Registro da proposta para quando o fluxo estiver estável.

**Objetivo:** encadear as etapas com um único comando, por exemplo `/sdd-tela X`, parando apenas nos pontos de participação humana.

A proposta abaixo foi descrita para o Claude Code (Opus 5.5 no plano, Sonnet 5.5 na execução). Para quem usa Codex, o equivalente é GPT 6.1 Sol no plano e GPT 6.1 Terra na execução; o mecanismo de subagente e de comando deve ser avaliado na própria ferramenta quando a ideia for implementada.

**Componentes:**

1. **Subagente `executor-plano`** (`.claude/agents/executor-plano.md`), com `model: sonnet` no frontmatter. Recebe o caminho de um plano aprovado e executa a etapa 3: lê `AGENTS.md`, as regras e as skills das "Diretrizes obrigatórias" do plano, implementa critério a critério com testes primeiro, roda testes, lint e build e devolve um relatório (critérios atendidos com `RF-*`, arquivos alterados, saída dos comandos, pendências). Não cria nem altera spec ou plano; diante de algo fora do plano, para e reporta.
2. **Skill ou comando `/sdd-tela`**, executado na sessão principal com Opus:
   1. Localiza a spec e cria o plano (skill `implementation-plan`).
   2. **Para** e pergunta as pendências; espera a aprovação do plano.
   3. Delega a implementação ao `executor-plano` (Sonnet), um plano por vez.
   4. Revisa o relatório do subagente e corrige ou reporta desvios.
   5. **Para** e pede o login no navegador e a confirmação do ambiente; gera e executa o cenário de testes (skill `screen-test-scenarios`) na sessão principal.
   6. Escreve `test-report.md` e `execution.md` e apresenta os `RF-*` validados e as pendências.

**Limitações a considerar:**

- O subagente começa sem o histórico da conversa e não fala com o usuário durante a execução; por isso o plano precisa chegar sem `PEND-*` em aberto.
- Os testes manuais no Chrome ficam na sessão principal, porque dependem do login do usuário.
- Subagentes não abrem outros subagentes.
