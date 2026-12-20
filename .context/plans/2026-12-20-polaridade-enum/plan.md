# Plano de implementação — Polaridade como lista fixa

Data: 2026-12-20. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Polaridade passa a ser uma lista fixa com "Quanto mais, melhor" e "Quanto menos, melhor", e a tela de cadastro de polaridades é excluída, para que nenhuma edição de cadastro desative os cálculos da [entrega anterior](../2026-12-20-polaridade-menor-melhor/plan.md).

Fora do escopo: backend, os outros cadastros auxiliares, componentes compartilhados e o recálculo ao voltar de "menos" para "mais" (pendência da entrega anterior).

Fontes funcionais: a tela não tem spec nem `RF-*`; os critérios citam a [D-25](../../functional-requirements/kpis/visualizacao-kpi/decisoes-aprovadas.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/kpis` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/cadastros-kpi.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/kpis/**" src/features/kpis`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `STATUS_KPI` em `kpis/types/kpi.ts` já é uma lista fixa (`as const`) usada no schema e no select; a polaridade segue o mesmo padrão.
- A polaridade é lida do cadastro auxiliar em `use-opcoes-auxiliares.ts`; a tela está em `routes/polaridades.tsx`, `paths.ts`, `rotas-publicas.tsx`, `nav-config.tsx` e `icons/index.ts`.
- Nenhum componente novo é necessário.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| P1. Excluir o cadastro de polaridades e fixar a lista | D-25 | CA-01 a CA-03 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `kpis/types/kpi.ts` | `POLARIDADES` e o tipo `Polaridade` |
| `kpis/utils/polaridade.ts` | `ehMenorMelhor` recebe `Polaridade` |
| `kpis/schemas/kpi-schema.ts`, `use-opcoes-auxiliares.ts` | Schema `z.enum` e opções vindas da lista |
| `cadastros-auxiliares`, `app`, `config`, `components/layouts`, `components/icons` | Remoção da tela, da rota, do item de menu e do ícone |

## 6. HTTP, rotas e persistência

Sem HTTP. A rota `/cadastros/polaridades` é removida.

## 7. Critérios de aceite e testes

| CA | Fonte | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | D-25 | Dado o schema do KPI, então aceita as duas polaridades e recusa vazio ou outro texto | `kpi-schema.test.ts` › "aceita só as duas polaridades" | Unitário |
| CA-02 | D-25 | Dado o formulário do KPI, então o select de polaridade mostra exatamente as duas opções | `kpis-cadastro.test.tsx` › "oferece só as duas polaridades" | Integração |
| CA-03 | D-25 | Dado o menu, então não há "Polaridades"; e `/cadastros/polaridades` abre a página não encontrada | `router.test.tsx` › "não oferece a tela de polaridades" | Integração |

Testes existentes que mudam: sai o caso de Polaridades em `cadastros-auxiliares-rotas.test.tsx`; saem os títulos e o passo do menu em `router.test.tsx`.

`RF-*` do escopo: nenhum (tela sem spec).

## 8. Sequência de implementação

1. Enum, tipo e schema (CA-01); select do KPI (CA-02).
2. Exclusão da tela, rota, menu e ícone (CA-03).
3. Testes relacionados, cobertura, lint e build; testes manuais no Chrome (DEV ou QA, login do usuário); `execution.md`.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido com os critérios validados e as pendências.
