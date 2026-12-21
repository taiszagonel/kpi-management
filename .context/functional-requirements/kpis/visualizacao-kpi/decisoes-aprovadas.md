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

## Polaridade "Quanto menos, melhor"

Aprovadas pelo usuário em 2026-12-20, na revisão do [plano](../../../plans/2026-12-20-polaridade-menor-melhor/plan.md).

Pedido: num KPI em "dias" com a polaridade "Quanto menos, melhor", todo valor abaixo da meta é bom (meta 5 e realizado 4 resultam em 120%), e o realizado não soma os dias dos meses.

As decisões abaixo valem só para essa polaridade. Os KPIs "Quanto mais, melhor" seguem as D-03 e D-08 a D-15 sem mudança.

| Nº | Assunto | Decisão |
|---|---|---|
| D-16 | Atingimento | `(2 − realizado ÷ meta) × 100`, com mínimo de 0%. Altera, nessa polaridade, a regra "mesma conta" do [plano do dashboard](../../../plans/2026-12-19-dashboard/plan.md). |
| D-17 | Alcance | Vale para qualquer unidade de medida, não só "dias". |
| D-18 | Realizado do KPI | É o valor da competência mais recente, sem somar os meses; lançar um mês anterior não o altera. O método de consolidação segue sem efeito no cálculo (altera a D-03 e a D-11). |
| D-19 | Mesmo mês | Um novo lançamento substitui o valor da competência. O formulário não mostra o seletor Incrementar / Decrementar (altera a D-07 e a D-08). |
| D-20 | KPI sem apuração | Sem lançamento e com realizado 0, o atingimento aparece como "—" e o KPI continua nos blocos de "Realizado / meta" do dashboard, com "—", sempre no fim da lista e fora da contagem de metas atingidas, sem aviso (alterada em 2026-12-20, a pedido do usuário: antes ficava fora dos blocos, com aviso). |
| D-21 | Valor zero | O formulário aceita 0, que resulta em 200%. |
| D-22 | Evolução e histórico | A evolução mostra o valor de cada competência, sem acumular nem partir de "Início" (altera a D-13). "Valor anterior" e "Novo valor" do histórico são os da competência lançada (altera a D-14). |
| D-23 | Edição pelo cadastro | O realizado digitado vira o valor da competência atual. Trocar a polaridade de um KPI com lançamentos recalcula o realizado pela regra da nova polaridade, salvo se o realizado também foi editado. |
| D-24 | Card por competência | Nessa polaridade, o painel oculta o "Total do período", mantém a média e mostra "Menor valor" no lugar de "Maior valor" (altera a D-15). |
| D-25 | Lista de polaridades | Pedido do usuário em 2026-12-20: a polaridade passa a ser uma lista fixa com "Quanto mais, melhor" e "Quanto menos, melhor", e a tela de cadastro de polaridades é excluída, para que os cálculos não dependam de um texto editável. |

## Meta e realizado por periodicidade

Aprovadas pelo usuário em 2026-12-20, na revisão do [plano](../../../plans/2026-12-20-realizado-por-periodicidade/plan.md).

Pedido: a meta vale para o período da periodicidade do KPI. Ex.: "Dúvidas respondidas", Mensal, meta 4: o usuário deve ter ao menos 4 dúvidas respondidas por mês; num KPI Trimestral de meta 3, são 3 nos três meses.

| Nº | Assunto | Decisão |
|---|---|---|
| D-26 | Período | A meta vale para o período de calendário que contém o mês atual: Mensal (1 mês), Trimestral (jan–mar, abr–jun, jul–set, out–dez), Semestral (jan–jun, jul–dez) e Anual. O realizado é apurado só com os lançamentos das competências desse período e volta a 0 quando um novo período começa. |
| D-27 | Consolidação | O método passa a valer, dentro do período, sobre o valor de cada competência com lançamento: Soma = total; Média = média só das competências com lançamento; Último valor = o da competência mais recente com lançamento (altera D-03, D-11 e D-18). |
| D-28 | Listas fixas | Periodicidade e método de consolidação passam a ser listas fixas (Mensal, Trimestral, Semestral, Anual; Soma, Média, Último valor) e as duas telas de cadastro saem do menu, como a de polaridades (D-25), porque o cálculo depende do texto. |
| D-29 | Campo "Realizado" | Sai do formulário do KPI; o realizado só muda por "Ajustar realizado" e é sempre calculado pelos lançamentos (substitui D-05, D-10 e D-23). |
| D-30 | Período sem lançamento | "Quanto mais, melhor" mostra realizado 0 (0%); "Quanto menos, melhor" mostra "—", como na D-20, agora por período. |
| D-31 | Ajuste | "Valor anterior" e "Novo valor" do histórico são os da competência lançada, nas duas polaridades (altera D-14). O formulário informa a que período a competência escolhida pertence. Lançar um mês de outro período não altera o realizado do período atual. |
| D-32 | Evolução | Um ponto por período com lançamento, com o realizado consolidado do período contra a meta, sem acumular (altera D-13 e D-22). O card "Realizado por competência" segue mensal; o "Total do período" passa a se chamar "Total lançado". |
| D-33 | Defasagem e meta | A defasagem segue informativa. Alterar a meta ou a periodicidade recalcula também os períodos passados, sem guardar versões. |
| D-34 | Persistência | Sem backend, KPIs, lançamentos e cadastros auxiliares são gravados no `localStorage` do navegador; conteúdo inválido volta aos dados de exemplo. |

## KPIs fora de Cadastros

Aprovada pelo usuário em 2026-12-20, na revisão do [plano](../../../plans/2026-12-20-ajustes-kpis-select/plan-01-kpis-fora-de-cadastros.md).

| Nº | Assunto | Decisão |
|---|---|---|
| D-35 | Menu e endereço | "KPIs" passa a ser item próprio do menu, entre Dashboard e Cadastros, no endereço `/kpis`; `/cadastros/kpis` redireciona para ele e a seção do cabeçalho é "Acompanhamento". |

## Exclusão no histórico de ajustes

Propostas do [plano 03](../../../plans/2026-12-20-ajustes-kpis-select/plan-03-excluir-ajuste.md), adotadas ao pedir a execução do plano em 2026-12-20.

| Nº | Assunto | Decisão |
|---|---|---|
| D-36 | Exclusão de ajuste | Cada linha do histórico tem a ação "Excluir", com confirmação. Ao excluir, os ajustes seguintes da mesma competência são refeitos: "Quanto mais, melhor" preserva a variação e recalcula "Valor anterior" e "Novo valor"; "Quanto menos, melhor" preserva o "Novo valor" e recalcula "Valor anterior" e "Variação". Outras competências e KPIs não mudam. |
| D-37 | Impressão | A coluna "Ações" de qualquer `Tabela` não aparece na impressão nem no PDF. |
| D-38 | Altura do select | A lista de opções de qualquer `CampoSelecao` tem no máximo 240 px, igual à da seleção múltipla, e rola; também nunca passa da altura disponível na janela. |
| D-39 | Realizado acumulado do ano | O card "Realizado" mostra "No período" e "Acumulado em AAAA" (ano vigente) lado a lado, cada um com atingimento e régua; empilhados em telas estreitas. Meta do ano: com consolidação "Soma", meta do período × períodos do ano; com "Média" e "Último valor", a própria meta. Ano sem lançamento segue a D-30. KPI anual mostra só um bloco. |
| D-40 | Exportar gráfico | Cada card de gráfico do relatório ("Realizado por competência" e "Evolução do realizado") tem, no cabeçalho, um botão só com ícone, com `aria-label` "Exportar gráfico <título>" e dica, que baixa o card como PNG (fundo claro, sem o botão), com todas as competências mesmo quando a faixa rola. Nome: `kpi-<código>-<gráfico>-AAAA-MM-DD.png`. Card sem dados: botão desabilitado. O botão não aparece na impressão. Falha na captura exibe um aviso. |

## Gráfico da evolução

Pedido do usuário em 2026-12-20, após comparar três alternativas na sandbox (`/sandbox/evolucao-realizado`): a "A".

| Nº | Assunto | Decisão |
|---|---|---|
| D-41 | Gráfico da evolução | O gráfico de áreas dá lugar a uma linha suave do realizado de cada período, sobre a "Zona da meta" (faixa verde acima da meta, ou abaixo dela em "Quanto menos, melhor") e com a meta tracejada. Acima do gráfico, o período mais recente: valor exato, variação em % sobre o período anterior (em cor neutra, como na D-15; "Primeiro período com ajuste" quando não há anterior ou ele é zero), a situação "Na meta", "Abaixo da meta" ou "Acima da meta" (com ícone e texto; realizado igual à meta conta como na meta) e a meta. O último ponto leva o valor numa pílula; a dica mostra período, realizado, meta, % da meta (omitido com meta zero) e a situação. A legenda com caixas de seleção sai (a meta vem rotulada no gráfico). Eixo com marcas redondas, sem partir de zero (valores positivos nunca ficam abaixo dele). Mantém a D-32 (um ponto por período, sem acumular), a tabela equivalente (Período, Realizado e Meta) e a exportação em PNG (D-40). |

## Meta opcional, peso e meta final

Aprovadas pelo usuário em 2026-12-21, na revisão dos [planos](../../../plans/2026-12-21-peso-meta-kpi/README.md).

Pedido: a meta do KPI passa a ser opcional; cada KPI tem um peso, visível no cadastro, na edição e na visualização; o usuário tem uma meta final, a soma ponderada dos atingimentos dos seus KPIs, que deve ser de ao menos 80%.

| Nº | Assunto | Decisão |
|---|---|---|
| D-42 | Usuário | Na POC há um só usuário, fixo: Taís Zagonel. Todos os KPIs compõem a meta final dele. O cadastro de usuários fica pendente, fora desta entrega. |
| D-43 | Peso | Percentual (0 a 100, aceita decimais), no cadastro, na edição, na lista e na ficha do relatório. KPI sem peso informado tem peso 0. |
| D-44 | Meta final | Atingimento ponderado = Σ (atingimento × peso) ÷ 100. A meta final é atingida com resultado de ao menos 80%. |
| D-45 | Sem teto | Atingimentos acima de 100% (inclusive até 200% em "Quanto menos, melhor") contam cheios. |
| D-46 | KPI sem meta | Não conta para a meta final nem para a soma dos pesos. Fica fora do atingimento do dashboard, como a meta zero. |
| D-47 | KPIs que contam | Só KPIs "Ativo", com meta e com peso diferente de zero, na meta final e na soma dos pesos. |
| D-48 | Período | Usa o atingimento acumulado no ano vigente de cada KPI (regra da D-39), sem misturar periodicidades. Sem lançamento no ano, "Quanto mais, melhor" tem realizado 0 e conta 0% (D-30); "Quanto menos, melhor" sem apuração segue a D-52. |
| D-49 | Exibição | Só no dashboard, por enquanto, com o nome fixo do usuário. |
| D-50 | Soma acima de 100% | Salvar um KPI (cadastro, edição ou distribuição de pesos) que leve a soma dos que contam acima de 100% é impedido, com mensagem no campo "Peso" e o peso ainda disponível. |
| D-51 | Soma abaixo de 100% | A meta final só é calculada com a soma exatamente em 100%. Abaixo disso, o dashboard mostra a soma atual e pede que os pesos sejam completados, com acesso a "Distribuir pesos" em `/kpis`. |
| D-52 | "Quanto menos, melhor" sem apuração | KPI que conta (ativo, com meta e peso) sem lançamento no ano vigente entra na meta final com atingimento 0%, pois o peso já está reservado nos 100%. No dashboard de atingimento continua a D-20. |
