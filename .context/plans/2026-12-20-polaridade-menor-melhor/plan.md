# Plano de implementação — Visualização de um KPI — Polaridade "Quanto menos, melhor"

Data: 2026-12-20. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Nos KPIs "Quanto menos, melhor", o atingimento passa a premiar valores abaixo da meta e o realizado deixa de somar os meses. Afeta o relatório `/kpis/:id`, o cadastro de KPIs e o cartão "Realizado / meta" do dashboard.

**Depende de:** [realizado por competência](../2026-12-20-realizado-competencia/plan.md), já implementado, inclusive o card novo (D-15), que ainda está sem commit.

Fora do escopo: backend, meta por mês, consolidação dos KPIs "Quanto mais, melhor" e `src/features/sandbox/`.

Fontes funcionais: a tela não tem spec nem `RF-*`; os critérios citam o pedido do usuário e as [decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md) (D-16 a D-23).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `calcularAtingimentos` usa realizado ÷ meta em qualquer polaridade: 4 de 5 dá 80%. O relatório e o dashboard já passam por essa função.
- `ajustarRealizado` soma a quantidade ao realizado do KPI, qualquer que seja a competência.
- `registrarMudanca` ignora lançamentos em que anterior e novo são iguais; o primeiro lançamento de um mês com valor 0 precisa ser gravado.
- `saldosPorCompetencia` soma as variações do mês. Se o lançamento gravar a diferença para o valor anterior do mês, ela já devolve o valor vigente, sem mudança.
- `sinais-kpi.tsx` e `bloco-atingimento.tsx` comparam o texto da polaridade diretamente.

Nenhum componente novo é necessário.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| P1. Alcance por unidade | D-17: todas as unidades | CA-01 | Decidido |
| P2. Vários meses | D-18: competência mais recente | CA-02 | Decidido |
| P3. Mesmo mês | D-19: substitui | CA-03 | Decidido |
| P4. KPI sem apuração | D-20: "—" e no fim dos blocos | CA-06 | Decidido |
| P5. Valor zero | D-21: aceito | CA-03 | Decidido |
| P6. Somas no card "Realizado por competência" (D-15) | Decidido em 2026-12-20: ocultar o total, manter a média e trocar "Maior valor" por "Menor valor" | CA-07 | Decidido |

Limite conhecido: a regra reconhece o texto exato "Quanto menos, melhor"; renomear essa polaridade no cadastro a desativa.

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `kpis/utils/polaridade.ts` (novo) | Identifica a polaridade "Quanto menos, melhor"; usado no cálculo e nos dois ícones |
| `kpis/utils/atingimento.ts`, `leitura-kpi.ts` | Fórmula da D-16 e KPIs sem apuração, a partir dos lançamentos |
| `kpis/utils/ajustar-realizado.ts`, `lancamentos.ts`, `competencia.ts` | Substituição do valor do mês, realizado pela competência mais recente e recálculo na troca de polaridade |
| `kpis/schemas/ajuste-schema.ts` | Aceita 0 nessa polaridade |
| `kpis/components/ajuste-realizado.tsx` | Sem o seletor de sentido nessa polaridade |
| `kpis/components/evolucao-kpi.tsx`, `resumo-kpi.tsx` | Valor de cada mês na evolução; "—" sem apuração |
| `kpis/components/kpis-cadastro.tsx` | Edição do realizado e troca de polaridade (D-23) |
| `dashboard/components/cartao-atingimento.tsx`, `dashboard/utils/formatar.ts` | Aviso de KPIs sem apuração |

## 6. HTTP, rotas e persistência

Sem HTTP e sem rota nova. Os dados continuam em memória.

## 7. Critérios de aceite e testes

Salvo indicação, os testes ficam em `src/features/kpis/`, ao lado do arquivo testado.

| CA | Fonte | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido, D-16, D-17 | Dado meta 5 e realizado 4, 5, 6 ou 12, então o atingimento é 120%, 100%, 80% ou 0%, em qualquer unidade; "Quanto mais, melhor" não muda | `atingimento.test.ts` › "quanto menos, melhor: abaixo da meta passa de 100%" | Unitário |
| CA-02 | Pedido, D-18 | Dado 6 em novembro e 4 em dezembro, então o realizado é 4; quando lança outubro depois, então continua 4 | `ajustar-realizado.test.ts` › "usa a competência mais recente"; `relatorio-competencia.test.tsx` › "não soma os meses e mostra 120%" | Unitário + Integração |
| CA-03 | D-19, D-21 | Dado 4 lançado no mês, quando lança 3 no mesmo mês, então o valor é 3; o seletor de sentido não aparece; 0 é aceito e gravado só nessa polaridade | `ajustar-realizado.test.ts` › "substitui o valor do mês" e "grava o primeiro lançamento zero"; `ajuste-schema.test.ts` › "aceita zero só em quanto menos, melhor"; `relatorio-competencia.test.tsx` › "não mostra o sentido do ajuste" | Unitário + Integração |
| CA-04 | D-22 | Dado 6 em novembro e 4 em dezembro, então a evolução mostra 6 e 4, sem "Início", e o histórico mostra os valores de cada mês | `relatorio-competencia.test.tsx` › "a evolução mostra o valor de cada mês" | Integração |
| CA-05 | D-23 | Dado um KPI com lançamentos, quando edita o realizado, então ele vira o valor do mês atual; quando só troca a polaridade, então o realizado é recalculado | `kpis-cadastro-edicao.test.tsx` › "editar o realizado substitui o mês atual" e "trocar a polaridade recalcula o realizado" | Integração |
| CA-06 | D-20 | Dado um KPI sem lançamento e com realizado 0, então o relatório mostra "—" e o dashboard o mantém nos blocos, com "—" (D-20, alterada em 2026-12-20) | `relatorio-kpi.test.tsx` › "mostra — sem apuração"; `src/features/dashboard/components/painel-kpis.test.tsx` › "mostra o KPI quanto menos, melhor sem apuração com —" | Integração |
| CA-07 | P6 | Números do painel do card por competência nessa polaridade | `relatorio-competencia.test.tsx` › "o painel não soma os meses" | Integração |

Teste existente que muda: em `painel-kpis.test.tsx`, "1 de 4 atingiram a meta" vira "0 de 4", pois o KPI contado tem 30 para uma meta de 24 (75%).

`RF-*` do escopo: nenhum (tela sem spec).

## 8. Sequência de implementação

1. `polaridade.ts` e a fórmula do atingimento (CA-01).
2. Lançamento por substituição, realizado pela competência mais recente e schema (CA-02, CA-03).
3. Formulário e evolução (CA-03, CA-04).
4. Edição pelo cadastro (CA-05).
5. KPI sem apuração no relatório e no dashboard (CA-06).
6. Painel do card por competência, depois da resposta da P6 (CA-07).
7. Testes relacionados de `kpis` e `dashboard`, cobertura, lint e build; depois, testes manuais no Chrome (somente DEV ou QA, com login feito pelo usuário), `test-report.md` e `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os critérios validados e as pendências.
