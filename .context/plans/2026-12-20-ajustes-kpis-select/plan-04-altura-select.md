# Plano de implementação — Ajustes de KPIs e select — Altura máxima do select

Data: 2026-12-20. Situação: implementado (testes manuais pendentes). Registro: [execution-04-altura-select.md](execution-04-altura-select.md).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Limita a altura da lista de opções do `CampoSelecao`, com rolagem dentro dela. Fora: busca nas opções e mudanças no `CampoSelecaoMultipla`, que já tem limite.

**Depende de:** nenhum.

**Habilita:** nenhum outro plano.

Fontes:

- Pedido do usuário em 2026-12-20. Não há spec nem `RF-*`: os critérios citam o item do pedido.
- Regras: [design-system.md](../../rules/design-system.md) e [http-and-data.md](../../rules/http-and-data.md) (não editar `components/ui/`).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system/campo` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/campos.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/campo/**" src/components/design-system/campo`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `CampoSelecao` é o único uso de `SelectContent`: a mudança alcança todos os selects de escolha única.
- `SelectContent` usa `position="item-aligned"` por padrão. Nesse modo, o Radix define `max-height: 100%` no próprio elemento, e uma classe de altura não tem efeito; por isso é preciso `position="popper"`.
- "Competência" tem 24 opções (D-09). `ListaOpcoesMultipla` usa `max-h-60` (240 px).

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| P-3 | Altura máxima de 240 px, igual à da seleção múltipla, em todos os selects? | CA-04.01 | Adotada na execução (D-38) |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/campo/campo-selecao.tsx` | `position="popper"` e altura máxima no `SelectContent`, limitada também por `--radix-select-content-available-height` |
| `src/components/REGISTRY.md` | Altura máxima e rolagem do `CampoSelecao` |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: componente de apresentação.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-04.01 | Item 5, P-3 | Dado o campo "Competência", quando o abro, então a lista tem no máximo 240 px, rola e permite escolher a 24ª opção | `e2e/campos.spec.ts` › "a lista do select tem altura máxima e rola até a última opção" | E2E |
| CA-04.02 | Item 5 | Dada uma janela baixa, quando abro o select, então a lista não sai da tela | `e2e/campos.spec.ts` › "a lista do select cabe em janela baixa" | E2E |

O nível é E2E porque o jsdom não calcula layout.

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Confirmar P-3.
2. Aplicar a posição e a altura máxima (CA-04.01, CA-04.02).
3. Rodar também os testes existentes de `campo-selecao.test.tsx`, do relatório e do formulário de KPI, que abrem selects.
4. Conferir no navegador listas curtas, a largura da lista e os selects dentro da gaveta de KPI, nos dois temas.
5. Atualizar `REGISTRY.md` e verificar cobertura, lint e build.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- Testes manuais em DEV ou QA com a skill `screen-test-scenarios`, registrados em `test-report.md`.
- `execution-04-altura-select.md` preenchido com os critérios validados e as pendências.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
