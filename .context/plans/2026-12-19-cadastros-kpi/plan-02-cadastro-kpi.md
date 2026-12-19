# Plano de implementação — Cadastro de KPI (mock)

Data: 2026-12-19. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice em [README.md](README.md).

## 1. Escopo e fontes

**Depende de:** [plano 01](plan-01-cadastros-auxiliares.md) (coleções de categorias, unidades, polaridades, consolidação e periodicidades). **Habilita:** nada.

Feature `src/features/kpis/`. A rota `/cadastros/kpis` troca o texto vazio pela tabela (código, nome, categoria, periodicidade, meta, responsável, status) e "Novo cadastro" abre a `Gaveta` `grande` com quatro blocos:

- **Identificação:** código, nome, descrição, categoria, objetivo estratégico.
- **Medição:** unidade, polaridade, método de consolidação, periodicidade, meta, defasagem esperada (opcional).
- **Gestão:** responsável, início da vigência, status, versão.
- **Relações:** KPIs relacionados (opcional).

Fora: edição, exclusão, filtros, API. Fonte: pedido do usuário e rascunho aprovado; não há spec nem `RF-*`.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

Reutilizados: `Cartao`, `Tabela`, `Gaveta`, `CampoTexto`, `CampoSelecao`, `Etiqueta`, `Botao`; coleções do plano 01 (via `index.ts` da feature `cadastros-auxiliares`); `colecao-em-memoria`. Faltam **`CampoAreaTexto`** (descrição) e **`CampoSelecaoMultipla`** (KPIs relacionados), componentes compartilhados autorizados pelo usuário; criá-los só nesta entrega, com testes, `REGISTRY.md` e exemplo em `/design-system`. Campos de data e número usam `CampoTexto` com `type`.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Componentes novos | Criar `CampoAreaTexto` e `CampoSelecaoMultipla` | CA-01, CA-08 | Aprovado |
| Responsável e objetivo estratégico | Texto livre | CA-02 | Aprovado |
| Versão e status | Versão "1" somente leitura; status inicial "Ativo" | CA-02, CA-04 | Aprovado |
| Defasagem e meta | Defasagem: inteiro em meses (opcional); meta: número | CA-03 | Aprovado |
| Código | Digitado e único | CA-05 | Aprovado |
| Opções de status | Ativo, Stand-by e Inativo (os três listados pelo usuário) | CA-02, CA-04 | Aprovado |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/campo/` | `campo-area-texto.tsx`, `campo-selecao-multipla.tsx` e testes; `REGISTRY.md`; seção de campos de `/design-system` |
| `src/features/kpis/` | `KpisCadastro` (cartão, tabela, gaveta), formulário em blocos, schema Zod, coleção `colecaoKpis` com exemplos, tipos |
| `src/app/routes/kpis.tsx` | rota fina, mantém título e cabeçalho |
| `e2e/cadastros-kpi.spec.ts` | fluxo auxiliar → KPI |

## 6. HTTP, rotas e persistência

Sem HTTP. Rota `/cadastros/kpis` já existe. Dados em memória; as opções dos selects vêm das coleções do plano 01.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido | Quando abrir "Novo cadastro", a gaveta grande mostra os quatro blocos com seus campos | `kpis-cadastro.test.tsx` › "CA-01: …" | Integração |
| CA-02 | Decisões 2 e 3 | Versão aparece "1" somente leitura, status começa "Ativo" (opções Ativo, Stand-by e Inativo), responsável e objetivo são texto livre | `kpis-cadastro.test.tsx` › "CA-02: …" | Integração |
| CA-03 | Decisão 4 | Meta exige número; defasagem é opcional e, se preenchida, inteiro | `kpi-schema.test.ts` › "CA-03: …" | Unidade |
| CA-04 | Pedido | Salvar inválido mostra erros nos campos obrigatórios; válido fecha a gaveta e inclui a linha com status e meta | `kpis-cadastro.test.tsx` › "CA-04: …" | Integração |
| CA-05 | Decisão 5 | Código repetido mostra erro e não inclui | `kpis-cadastro.test.tsx` › "CA-05: …" | Integração |
| CA-06 | Pedido | Cancelar descarta o que foi digitado | `kpis-cadastro.test.tsx` › "CA-06: …" | Integração |
| CA-07 | Pedido | Item criado em um auxiliar aparece como opção do KPI | `kpis-cadastro.test.tsx` › "CA-07: …" | Integração |
| CA-08 | Decisão 1 | Campos novos: área de texto com rótulo e erro; seleção múltipla escolhe e remove opções | `campo-area-texto.test.tsx`, `campo-selecao-multipla.test.tsx` › "CA-08: …" | Componente |
| CA-09 | Pedido | KPIs já cadastrados são opções de "relacionados"; a escolha aparece ao salvar | `kpis-cadastro.test.tsx` › "CA-09: …" | Integração |
| CA-10 | Pedido | Fluxo ponta a ponta: criar categoria, depois um KPI com ela | `e2e/cadastros-kpi.spec.ts` › "CA-10: …" | E2E |

## 8. Sequência de implementação

1. `CampoAreaTexto` e `CampoSelecaoMultipla` (CA-08), com `REGISTRY.md` e `/design-system`.
2. Schema, coleção e tipos (CA-03, CA-05).
3. Formulário em blocos e cartão com tabela (CA-01, CA-02, CA-04, CA-06, CA-07, CA-09).
4. Rota, E2E (CA-10).

## 9. Definição de conclusão

- Testes relacionados passando e cobertura ≥ 80% do código novo.
- `npm run lint` e `npm run build` sem erros.
- `execution-02-cadastro-kpi.md` preenchido.
