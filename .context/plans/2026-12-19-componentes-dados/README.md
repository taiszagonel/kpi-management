# Planos de implementação — Cartão, totalizadores, gráficos e tabela

Data: 2026-12-19. Sem spec funcional: pedido direto do usuário, com referências em `.context/design-refs/components/`.

## Por que vários planos

São quatro componentes independentes, cada um revisável e testável sozinho; os gráficos ainda trazem uma dependência nova.

## Planos

| Ordem | Plano | Entrega | Depende de | Situação |
|---|---|---|---|---|
| 01 | [plan-01-cartao.md](plan-01-cartao.md) | Cartão e botão só de ícone | — | implementado, verificação manual pendente |
| 02 | [plan-02-totalizadores.md](plan-02-totalizadores.md) | Faixa de indicadores | 01 (demonstração) | implementado, verificação manual pendente |
| 03 | [plan-03-graficos.md](plan-03-graficos.md) | Área e barras | 01 (demonstração) | implementado, verificação manual pendente |
| 04 | [plan-04-tabela.md](plan-04-tabela.md) | Tabela ordenável e expansível | 01 | implementado, verificação manual pendente |

## Cobertura de critérios

| Critérios | Plano | Observação |
|---|---|---|
| CD-01 e CD-02 | 01 | — |
| CD-03 a CD-05 | 02 | — |
| CD-06 a CD-09 | 03 | — |
| CD-10 a CD-13 | 04 | — |

## Notas comuns

- Executar antes de [2026-12-19-campos-e-sidebar](../2026-12-19-campos-e-sidebar/README.md), cuja sidebar usa o botão só de ícone do plano 01.
- Os componentes recebem dados por props e são mostrados em `/design-system`, com exemplos em português e R$.

## Pendências abertas

Nenhuma.
