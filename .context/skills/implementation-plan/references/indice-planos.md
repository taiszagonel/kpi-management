# Índice de vários planos (`README.md` da pasta da entrega)

Use este modelo quando a tela gerar mais de um plano.

```markdown
# Planos de implementação — <Tela> (<SIGLA>)

Data: AAAA-MM-DD. Spec: [<tela>.md](../../functional-requirements/<modulo>/<tela>/<tela>.md).

## Por que vários planos

<Uma ou duas frases citando os critérios de divisão aplicados.>

## Planos

| Ordem | Plano | Entrega | Depende de | Situação |
|---|---|---|---|---|
| 01 | [plan-01-<entrega>.md](plan-01-<entrega>.md) | … | — | em elaboração |
| 02 | [plan-02-<entrega>.md](plan-02-<entrega>.md) | … | 01 | em elaboração |

## Cobertura de requisitos

| RF | Plano | Observação |
|---|---|---|
| RF-<SIGLA>-001 a 007 | 01 | — |
| RF-<SIGLA>-4xx | — | Fora do escopo: calculado pelo servidor |

## Pendências abertas

| Pendência | Pergunta ao usuário | Planos e critérios bloqueados |
|---|---|---|
```

Confira que cada `RF-*` da spec aparece exatamente uma vez na tabela de cobertura (intervalos são permitidos).
