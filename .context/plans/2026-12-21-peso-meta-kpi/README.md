# Planos de implementação — Meta opcional, peso e meta final dos KPIs

Data: 2026-12-21. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

**Fonte:** não há spec com `RF-*`. Os critérios (`CA-*`) citam o pedido do usuário e as decisões D-42 a D-52 de [decisoes-aprovadas.md](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md#meta-opcional-peso-e-meta-final).

**Pedido:** (1) a meta do KPI passa a ser opcional; (2) cada KPI tem um peso, visível no cadastro, na edição e na visualização; (3) o usuário tem uma meta final, a soma ponderada dos atingimentos dos seus KPIs, que deve ser de ao menos 80%.

## Por que vários planos

Três entregas funcionais independentes e testáveis sozinhas: a meta opcional mexe em cálculos e telas existentes; o peso cria um campo e uma regra de soma; a meta final depende das duas.

## Planos

| Ordem | Plano | Entrega | Depende de | Situação |
|---|---|---|---|---|
| 01 | [plan-01-meta-opcional.md](plan-01-meta-opcional.md) | Meta opcional no cadastro, no relatório e no dashboard | — | aprovado |
| 02 | [plan-02-peso-kpi.md](plan-02-peso-kpi.md) | Peso no cadastro, na edição, na lista e no relatório; soma de no máximo 100%; "Distribuir pesos" | 01 | aprovado |
| 03 | [plan-03-meta-final.md](plan-03-meta-final.md) | Meta final ponderada no dashboard | 01 e 02 | aprovado |

## Cobertura

Sem `RF-*`. Cada item do pedido e cada decisão aparecem em um plano:

| Origem | Plano |
|---|---|
| Pedido (1), D-46 (atingimento do dashboard) | 01 |
| Pedido (2), D-43, D-47 (soma dos pesos), D-50 | 02 |
| Pedido (3), D-42, D-44, D-45, D-46, D-47, D-48, D-49, D-51, D-52 | 03 |

## Fora do escopo

- Cadastro de usuários e vínculo do KPI a um usuário (D-42): pendente, a POC tem um só usuário.
- Meta final em outras telas além do dashboard (D-49).

## Pendências abertas

Nenhuma. A P-17 foi decidida na D-52 ("Quanto menos, melhor" sem lançamento no ano conta 0%).
