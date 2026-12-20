# Execução — Cabeçalho do KPI específico

Data: 2026-12-20. Plano: [plan-02-cabecalho-kpi.md](plan-02-cabecalho-kpi.md). Implementação em `src/components/layouts/cabecalho-pagina.tsx` e `src/features/kpis/components/relatorio-kpi.tsx`.

## Funcionalidades entregues

- `CabecalhoPagina` ganha `disposicao="empilhada"`: título em toda a largura e, abaixo, descrição à esquerda e ações à direita (empilhadas no celular). O padrão `lado-a-lado` não mudou.
- O relatório do KPI usa a disposição empilhada.
- `REGISTRY.md` e a página `/design-system` documentam e demonstram a opção.
- `e2e/relatorio-kpi.spec.ts` corrigido: usava "Receita líquida" e o valor de outro KPI; agora usa "Dúvidas respondidas" (meta 4).

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/layouts src/features/kpis src/features/design-system src/app` | 34 arquivos, 159 testes passando (mais 1 teste novo depois, 4 passando em `cabecalho-pagina.test.tsx`) |
| `npx playwright test` (relatorio-kpi, design-system, cabecalho-pagina) | 21 passando, 1 falhando: "navega pelas seções por teclado" (`design-system.spec.ts`) |
| `npm run lint` / `npm run build` | sem erros |

A falha de "navega pelas seções por teclado" já ocorre sem as mudanças desta entrega (verificado com `git stash`); não foi tratada aqui.

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-02.01 | `e2e/relatorio-kpi.spec.ts` › "o título ocupa a largura e a descrição e os botões ficam abaixo"; unitário em `cabecalho-pagina.test.tsx` (cobertura da opção) |
| CA-02.02 | `e2e/relatorio-kpi.spec.ts` › "nome longo não rola na horizontal no celular" |

## Commits

Nenhum ainda.

## Pendências e homologação externa

- Testes manuais em DEV ou QA e `test-report.md` não executados; visual nos dois temas e na impressão não conferido manualmente (o E2E de impressão passa).
- Cobertura numérica de `cabecalho-pagina.tsx` não obtida (relatório de cobertura sem saída neste ambiente).
- Falha preexistente em `design-system.spec.ts` (navegação por teclado).
