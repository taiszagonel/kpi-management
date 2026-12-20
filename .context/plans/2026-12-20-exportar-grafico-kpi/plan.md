# Plano de implementação — Relatório de KPI — Exportar gráfico

Data: 2026-12-20. Situação: aprovado (ver [execução](execution.md)).

## 1. Escopo e fontes

Botão de ícone em cada card de gráfico de `/kpis/:id` que exporta o card isolado em PNG. Fora do escopo: PDF por card e exportação dos demais cards.

- [Decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md): D-40. A tela não tem spec com `RF-*`; os critérios abaixo derivam da D-40.

## 3. Diagnóstico

Reutiliza `Cartao` (slot `acoes`), `Botao tamanho="icone"`, `Dica` e `IconeExportar`. Falta a captura de imagem (`html-to-image`) e o ref em `Cartao`.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Os dois cards de gráfico têm o botão de exportar com nome acessível | `botao-exportar-grafico.test.tsx`, `relatorio-kpi.test.tsx` | Componente |
| CA-02 | Clique exporta o card certo com o nome `kpi-<código>-<gráfico>-AAAA-MM-DD.png` | idem; `nome-arquivo-grafico.test.ts` | Unitário/Componente |
| CA-03 | Card sem dados: botão desabilitado | `relatorio-kpi.test.tsx` | Componente |
| CA-04 | Falha na captura mostra aviso | `botao-exportar-grafico.test.tsx` | Componente |
| CA-05 | O botão não aparece na impressão nem na imagem | `exportar-imagem.test.ts`, E2E | Unitário/E2E |
| CA-06 | O download ocorre no navegador | `e2e/relatorio-kpi.spec.ts` | E2E |

## 8. Sequência

1. Testes (vermelho). 2. `lib/exportar-imagem.ts`, `utils/nome-arquivo-grafico.ts`. 3. `botao-exportar-grafico.tsx`. 4. Ref em `Cartao` e ligação nos dois cards. 5. `/design-system`. 6. Lint, build, cobertura, E2E.
