# Plano de implementação — <Tela>[ — <Entrega>]

Data: AAAA-MM-DD. Situação: em elaboração | aprovado | executado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Com vários planos, o índice fica no `README.md` desta pasta.

## 1. Escopo e fontes

O que será implementado e o que fica fora. Com vários planos: **Depende de** e **Habilita**.

Fontes funcionais:

- [<Tela>](../../functional-requirements/<modulo>/<tela>/<tela>.md)
- Contrato HTTP: `endpoints-<tela>.md` ou Anexo A da spec
- [Decisões aprovadas](../../functional-requirements/<modulo>/<tela>/decisoes-aprovadas.md), se existir

## 2. Diretrizes obrigatórias

Bloco literal de [diretrizes-obrigatorias.md](../../skills/implementation-plan/references/diretrizes-obrigatorias.md).

## 3. Diagnóstico do projeto

Features, componentes (com caminho) e padrões existentes que serão reutilizados, e o que falta.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|

Nenhum `PEND-*` é resolvido por suposição; decisões do usuário vão para `decisoes-aprovadas.md`, ao lado da spec.

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|

## 6. HTTP, rotas e persistência

## 7. Critérios de aceite e testes

| CA | RF | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | RF-<SIGLA>-001 | … | `src/features/<feature>/…test.tsx` › "<nome do caso>" | Integração (MSW) |

`RF-*` do escopo sem critério e motivo: …

## 8. Sequência de implementação

1. … (teste primeiro: vermelho → verde → refatoração)

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com `RF-*` validados e pendências.
