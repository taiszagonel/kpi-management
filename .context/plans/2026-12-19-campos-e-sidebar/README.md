# Planos de implementação — Input de texto, select e sidebar

Data: 2026-12-19. Sem spec funcional: pedido direto do usuário, com referências em `.context/design-refs/components/`.

## Por que vários planos

São três entregas com riscos diferentes: o select reutiliza a moldura do input, e a sidebar altera a estrutura de todas as páginas.

## Planos

| Ordem | Plano | Entrega | Depende de | Situação |
|---|---|---|---|---|
| 01 | [plan-01-campo-texto.md](plan-01-campo-texto.md) | Input de texto e moldura de campo | — | implementado, testes manuais pendentes |
| 02 | [plan-02-select.md](plan-02-select.md) | Select de escolha única | 01 | implementado, testes manuais pendentes |
| 03 | [plan-03-sidebar.md](plan-03-sidebar.md) | Sidebar, gaveta e logo "fi" | 01 de [componentes-dados](../2026-12-19-componentes-dados/plan-01-cartao.md) | implementado, testes manuais pendentes |

## Cobertura de critérios

| Critérios | Plano | Observação |
|---|---|---|
| CS-01 a CS-04 | 01 | — |
| CS-05 a CS-08 | 02 | — |
| CS-09 a CS-15 | 03 | — |

## Notas comuns

- Executar depois de [2026-12-19-componentes-dados](../2026-12-19-componentes-dados/README.md).
- As referências definem forma e layout; as cores vêm dos tokens da marca, nos dois temas.

## Pendências abertas

Nenhuma.
