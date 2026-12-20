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

## Realizado por competência

Aprovadas pelo usuário em 2026-12-20, na revisão do [plano](../../../plans/2026-12-20-realizado-competencia/plan.md).

Pedido: o ajuste recebe apenas o valor do mês e a competência, com Incrementar ou Decrementar, sem cálculo pelo usuário; um card novo, acima de "Evolução do realizado", mostra em barras o realizado mês a mês; a evolução usa a competência; o histórico ganha a coluna "Competência".

| Nº | Assunto | Decisão |
|---|---|---|
| D-08 | Formulário de ajuste | Só "Realizado do mês", "Competência" e o sentido. Saem a equação e o campo "Observação" (altera a D-01, a D-03 e a D-07). A coluna "Observação" do histórico permanece, pois a edição pelo cadastro a preenche. |
| D-09 | Competências disponíveis | Lista com o mês atual, já selecionado, e os 23 anteriores. Sem meses futuros. |
| D-10 | Edição pelo cadastro | A diferença do realizado é lançada na competência do mês atual (complementa a D-05). |
| D-11 | Consolidação | O ajuste continua somado ou subtraído direto do realizado, qualquer que seja a unidade ou o método de consolidação (mantém a D-03). Em KPIs de %, 40% em um mês e 42% em outro resultam em 82%. |
| D-12 | Barras por competência | Uma barra por mês com ajuste, com o saldo dos ajustes daquele mês. O saldo inicial, sem lançamento, não vira barra. |
| D-13 | Evolução | Um ponto por competência, em ordem de mês, com o acumulado e a meta, a partir de "Início" (saldo sem lançamento). O último ponto é o realizado atual. |
| D-14 | Histórico | Segue a ordem de registro, com "Valor anterior" e "Novo valor" do momento do ajuste, mesmo em ajustes de meses passados. |
| D-15 | Card por competência | Pedido do usuário em 2026-12-20, após comparar três variantes na sandbox: colunas com os meses no eixo X, valores no eixo Y e linha da média. Cada mês é selecionável, com o mais recente já escolhido. O painel mostra o mês escolhido (valor e diferença para a competência anterior com ajuste) e, no mesmo estilo, "Total do período", "Média por competência" e "Maior valor". Total e média consideram só as competências com ajuste (D-12). A "Soma até este mês" foi retirada a pedido do usuário, por repetir o total. |
