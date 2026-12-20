# Decisões aprovadas — Visualização de um KPI

Aprovadas pelo usuário em 2026-12-19, na revisão do plano de implementação. A tela ainda não tem spec nem `RF-*`: a fonte é o pedido do usuário e as decisões abaixo.

## Pedido

Tela de um KPI específico, em formato de relatório, com o acompanhamento completo. É aberta pelo botão "Visualizar" da tabela de KPIs ou pelo clique nos cards de "Realizado / meta" do dashboard. Permite incrementar e decrementar o realizado e exportar o relatório em PDF.

## Decisões

| Nº | Assunto | Decisão |
|---|---|---|
| D-01 | Histórico de ajustes | Cada ajuste do realizado é registrado com data e hora, valor anterior, variação, novo valor e observação opcional. O autor não é registrado, pois ainda não há usuário autenticado. |
| D-02 | Exportação em PDF | Usa a impressão do navegador ("Salvar como PDF"), com layout A4 próprio e sem dependência nova. |
| D-03 | Forma do ajuste | Campo "Quantidade" (maior que zero, aceita decimais) com os botões "Incrementar" e "Decrementar". O valor é somado ou subtraído direto do realizado, qualquer que seja o método de consolidação. |
| D-04 | Limites do ajuste | Permitido em qualquer status do KPI. O realizado pode ficar negativo, como já permite o formulário de edição. |
| D-05 | Edição pelo cadastro | Mudar o realizado em "Editar" também gera um registro no histórico. |
| D-06 | Componente compartilhado | O `AppShell` pode ser alterado para ocultar o menu e a marca-d'água na impressão, sem mudança na tela. |
| D-07 | Visual (sandbox, 2026-12-20) | Resumo em "Régua" (realizado grande e régua até a meta); ajuste em "Equação" (realizado atual + quantidade = novo realizado, com seletor Incrementar / Decrementar e botão "Registrar ajuste"); ficha em "Colunas" (blocos Identificação, Medição, Gestão e Relações lado a lado). Altera a forma do ajuste da D-03: o sentido é escolhido num seletor e há um só botão de registro. |
