# Execução — Relatório de KPI — Exportar gráfico

Data: 2026-12-20. Plano: [plan.md](plan.md).

## Validado

- D-40 / CA-01 a CA-06: botão de ícone nos cards "Realizado por competência" e "Evolução do realizado", exporta o card em PNG com o nome `kpi-<código>-<gráfico>-AAAA-MM-DD.png`, desabilitado sem dados, aviso em falha, oculto na impressão e na imagem.
- Testes: unitários e de componente (`exportar-imagem`, `nome-arquivo-grafico`, `botao-exportar-grafico`, `relatorio-kpi`) e E2E (`e2e/relatorio-kpi.spec.ts`, download e impressão).
- Cobertura dos arquivos novos: linhas 96,9%, branches 90%, funções 100%. `npm run lint` e `npm run build` sem erros.

## Desvios do plano

- O botão captura a `section` mais próxima (`closest`), em vez de `Cartao` aceitar `ref`; `Cartao` não mudou.
- A página `/design-system` não mudou: não há componente ou token novo, e a seção Cartão já mostra ações de ícone.
- Sem teste automatizado do card vazio no relatório (o estado desabilitado é coberto no teste do botão).

## Pendências

- Cenário de testes manuais em DEV (SDD 4/5) ainda não executado; a captura real de várias competências com rolagem só foi verificada no E2E de download.
- A porta 5173 estava ocupada por um servidor externo; o E2E rodou numa configuração temporária em outra porta, já removida.

## Commits

Nenhum ainda.
