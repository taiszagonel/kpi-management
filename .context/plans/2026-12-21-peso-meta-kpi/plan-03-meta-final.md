# Plano de implementação — KPIs — Meta final no dashboard

Data: 2026-12-21. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice dos planos no [README.md](README.md) desta pasta.

## 1. Escopo e fontes

O dashboard ganha o cartão "Meta final" do usuário fixo Taís Zagonel: atingimento ponderado dos KPIs que contam, no acumulado do ano vigente, e a situação diante do mínimo de 80%.

**Depende de:** planos 01 e 02. **Fora:** cadastro de usuários (D-42), meta final em outras telas (D-49).

Fontes funcionais:

- Pedido do usuário, item (3), no [índice](README.md)
- [Decisões aprovadas](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md): D-42, D-44 a D-49, D-51, D-52; D-30 e D-39 (acumulado do ano)

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/dashboard` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/dashboard/**" src/features/dashboard`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- Acumulado do ano: `src/features/kpis/utils/apurar.ts` (`apurarAno`, D-39, com `metaDoAno`).
- Atingimento: `utils/atingimento.ts` (`percentualAtingimento`, sem teto, e até 200% em "Quanto menos, melhor"), exportado por `@/features/kpis`.
- Lançamentos: `hooks/use-lancamentos.ts`; KPIs apurados: `hooks/use-kpis-apurados.ts`.
- Pesos: `utils/pesos.ts` do plano 02 (`contaNaMetaFinal`, `somaPesos`).
- Dashboard: `src/features/dashboard/components/painel-kpis.tsx` (grade de cartões), `cartao-atingimento.tsx` como referência de cartão; lê KPIs só por `@/features/kpis`.
- Reutilização: `Cartao`, `Totalizadores`/`Totalizador`, `Tabela`, `Etiqueta` de `@/components/design-system`; `StatusMeta` não é exportado por `kpis` e a situação usa `Etiqueta` com ícone e texto. Nenhum componente compartilhado novo.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Usuário | D-42: fixo "Taís Zagonel", todos os KPIs | CA-03.01 | Decidido |
| Cálculo | D-44: Σ (atingimento × peso) ÷ 100, mínimo 80%; D-45 sem teto | CA-03.02 | Decidido |
| KPIs que contam | D-46, D-47 | CA-03.03 | Decidido |
| Período | D-48: acumulado do ano vigente | CA-03.02 | Decidido |
| Soma ≠ 100% | D-51: sem cálculo, com aviso e acesso a "Distribuir pesos" | CA-03.04 | Decidido |
| P-17 | D-52: "Quanto menos, melhor" que conta, sem lançamento no ano, entra com 0% | CA-03.05 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| Utils (`kpis`) | `utils/meta-final.ts`: `calcularMetaFinal(kpis, lancamentos, competencia)` → `{ situacao: 'pesos-incompletos', soma }` ou `{ situacao: 'calculada', resultado, atingiu, itens: [{ kpi, peso, atingimento }] }`; constante `META_FINAL_MINIMA = 80` e `USUARIO_POC = 'Taís Zagonel'` |
| Hook (`kpis`) | `hooks/use-meta-final.ts`, exportado por `@/features/kpis` com os tipos |
| Componentes (`dashboard`) | `cartao-meta-final.tsx`: `Cartao` "Meta final — Taís Zagonel" com `Totalizador` do resultado (%), situação "Meta final atingida" ou "Abaixo de 80%" (`Etiqueta` com ícone), e `Tabela` dos KPIs (código, nome, peso, atingimento no ano, contribuição); com soma ≠ 100%, mensagem "Os pesos somam X%. Complete 100% para calcular a meta final." e link "Distribuir pesos" para `/kpis` |
| Página | `painel-kpis.tsx` inclui o cartão na grade, no topo, em toda a largura |

## 6. HTTP, rotas e persistência

Sem HTTP. O link usa o caminho de `/kpis` de `src/config/paths.ts`, recebido por prop (a feature não conhece rotas). Sem persistência nova: o cálculo deriva de KPIs e lançamentos.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-03.01 | D-42, D-49 | Dado o dashboard, quando abre, então vejo o cartão "Meta final — Taís Zagonel" | `src/features/dashboard/components/painel-kpis.test.tsx` › "mostra a meta final de Taís Zagonel" | Integração |
| CA-03.02 | D-44, D-45, D-48 | Dado KPIs que contam com pesos 60% e 40% e atingimentos no ano de 120% e 50%, quando calculo, então o resultado é 92% e a meta final é atingida; com 70% e 90%, 78% e não atingida; 80% exato é atingida | `src/features/kpis/utils/meta-final.test.ts` › "pondera o atingimento do ano pelos pesos", "não limita atingimentos acima de 100%" e "considera atingida a partir de 80%" | Unitário |
| CA-03.03 | D-46, D-47 | Dado KPIs inativos, sem meta ou com peso 0, quando calculo, então eles ficam fora dos itens e da soma | `src/features/kpis/utils/meta-final.test.ts` › "deixa de fora KPIs que não contam" | Unitário |
| CA-03.04 | D-51 | Dado pesos que somam 70%, quando abro o dashboard, então não há resultado e vejo "Os pesos somam 70%. Complete 100% para calcular a meta final." com o link "Distribuir pesos" | `src/features/kpis/utils/meta-final.test.ts` › "não calcula com pesos abaixo de 100%"; `src/features/dashboard/components/painel-kpis.test.tsx` › "pede para completar os pesos" | Unitário + Integração |
| CA-03.05 | D-52 | Dado um KPI "Quanto menos, melhor" que conta, sem lançamento no ano, quando calculo, então ele entra com atingimento 0% e seu peso na ponderação | `src/features/kpis/utils/meta-final.test.ts` › "conta 0% para Quanto menos, melhor sem lançamento no ano" | Unitário |
| CA-03.06 | D-44 | Dado a meta final calculada, quando vejo o cartão, então o resultado, a situação (ícone e texto) e a tabela dos KPIs com peso, atingimento e contribuição aparecem | `src/features/dashboard/components/painel-kpis.test.tsx` › "detalha a meta final por KPI" | Integração |

## 8. Sequência de implementação

1. `utils/meta-final.ts` (CA-03.02 a CA-03.05), teste primeiro.
2. `use-meta-final.ts` e exportação pública.
3. `cartao-meta-final.tsx` no `painel-kpis.tsx` (CA-03.01, CA-03.04, CA-03.06); conferir a exportação em PDF do dashboard com o cartão novo.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution-03-meta-final.md` preenchido com os critérios validados e pendências.
