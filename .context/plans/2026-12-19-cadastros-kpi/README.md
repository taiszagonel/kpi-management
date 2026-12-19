# Cadastros de KPI e tabelas auxiliares (mock) — Índice dos planos

Data: 2026-12-19. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

**Fonte:** não há spec em `.context/functional-requirements/`; a fonte é o pedido do usuário (lista de cadastros e campos) e o rascunho de plano aprovado por ele. Não há `RF-*`: os critérios de aceite (`CA-*`) citam o pedido ou a decisão registrada abaixo.

**Escopo:** seis telas em Cadastros, com listagem e "Novo cadastro" abrindo a `Gaveta`. Sem backend: dados em memória, que voltam aos exemplos ao recarregar. **Fora:** filtros, API, permissões (edição e exclusão entram no plano 03).

## Ordem e dependências

| Ordem | Plano | Entrega | Depende de |
|---|---|---|---|
| 1 | [plan-01-cadastros-auxiliares.md](plan-01-cadastros-auxiliares.md) | Unidades de medida, Periodicidades, Categorias, Polaridades, Métodos de consolidação | — |
| 2 | [plan-02-cadastro-kpi.md](plan-02-cadastro-kpi.md) | Cadastro de KPI | Plano 01 |
| 3 | [plan-03-acoes-linha.md](plan-03-acoes-linha.md) | Ações de linha (visualizar, editar, excluir): auxiliares e KPI (CA-16 concluído) | Planos 01 e 02 |

Execução: [execution-01-cadastros-auxiliares.md](execution-01-cadastros-auxiliares.md) (concluída) e [execution-02-cadastro-kpi.md](execution-02-cadastro-kpi.md) (concluída), [execution-03-acoes-linha.md](execution-03-acoes-linha.md) (concluída, inclui CA-16) nesta pasta. Cada cadastro é implementado em um chat novo (Sonnet 5.5).

## Decisões aprovadas (usuário)

| # | Decisão |
|---|---|
| 1 | `CampoAreaTexto` e `CampoSelecaoMultipla` compartilhados: criar, **só quando o plano 02 precisar** (com registro em `REGISTRY.md` e na página `/design-system`). |
| 2 | Responsável e objetivo estratégico: texto livre (não há cadastro deles). |
| 3 | Versão: "1", somente leitura. Status inicial: "Ativo". |
| 4 | Defasagem esperada: inteiro em meses, opcional. Meta: número único. |
| 5 | Código do KPI: digitado, único (erro se repetido). |
| 6 | Estado em `src/lib/colecao-em-memoria.ts`, sem biblioteca nova. |
| 7 | Status do KPI: Ativo, Stand-by ou Inativo (inicial "Ativo"). |

## Cobertura

Sem `RF-*`. Todo `CA-*` de cada plano tem ao menos um teste; ver a seção 7 de cada plano.

## Plano 03 — CA-16 (KPI)

Concluído: CA-16 validado por `src/features/kpis/components/kpis-cadastro-acoes.test.tsx` e `kpis-cadastro-edicao.test.tsx`; detalhes e verificação em [execution-03-acoes-linha.md](execution-03-acoes-linha.md).
