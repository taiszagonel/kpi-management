# Plano de implementação — Dashboard — Exportar PDF

Data: 2026-12-20. Situação: executado (ver [execução](execution.md)).

## 1. Escopo e fontes

Botão "Exportar PDF" no cabeçalho do Dashboard (`/`) que baixa a tela (cabeçalho e três cards) como PDF. Fora do escopo: PDF por card, geração no backend e outras telas. Sem spec com `RF-*`: os critérios derivam do pedido e das decisões abaixo.

## 4. Decisões (assumidas pelos padrões recomendados, a confirmar)

- D-1 Abordagem: `html-to-image` (já instalado) + `jspdf` (nova dependência).
- D-2 Formato: A4 paisagem, largura da página, com quebra em novas páginas se passar da altura.
- D-3 Conteúdo: cabeçalho da página e os cards; o botão fica fora do PDF.
- D-4 Nome do arquivo: `dashboard-AAAA-MM-DD.pdf`.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Botão visível com nome acessível "Exportar PDF" | `botao-exportar-pdf.test.tsx` | Componente |
| CA-02 | Clique gera o PDF com o nome `dashboard-AAAA-MM-DD.pdf`, em uma ou mais páginas | `exportar-pdf.test.ts`, `nome-arquivo-pdf.test.ts`, `botao-exportar-pdf.test.tsx` | Unitário/Componente |
| CA-03 | Desabilitado sem KPIs ativos ou exportando | `botao-exportar-pdf.test.tsx` | Componente |
| CA-04 | Falha mostra aviso | `botao-exportar-pdf.test.tsx` | Componente |
| CA-05 | Botão fora da captura | `botao-exportar-pdf.test.tsx`, `exportar-imagem.test.ts` | Componente/Unitário |
| CA-06 | Download real no navegador | `e2e/dashboard.spec.ts` | E2E |
