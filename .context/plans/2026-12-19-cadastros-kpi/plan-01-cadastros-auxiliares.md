# Plano de implementação — Cadastros auxiliares (mock)

Data: 2026-12-19. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice em [README.md](README.md).

## 1. Escopo e fontes

**Depende de:** nada. **Habilita:** [plano 02](plan-02-cadastro-kpi.md).

Cinco telas com a mesma estrutura, em `src/features/cadastros-auxiliares/`: **Unidades de medida** (`/cadastros/unidades`, campo *Nome*), **Periodicidades** (`/cadastros/periodicidades`, *Descrição*), **Categorias** (`/cadastros/categorias`, *Nome*), **Polaridades** (`/cadastros/polaridades`, *Descrição*) e **Métodos de consolidação** (`/cadastros/metodos-consolidacao`, *Descrição*). Cada uma tem listagem (`Tabela` em `Cartao`) e "Novo cadastro" que abre a `Gaveta` com o formulário (React Hook Form + Zod). Fora: edição, exclusão, filtros, API.

Fonte: pedido do usuário e rascunho aprovado; não há spec nem `RF-*`.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

Reutilizados: `Cartao`, `Tabela`, `Gaveta`, `CampoTexto`, `Botao` (`@/components/design-system`), `CabecalhoPagina`, `ConteudoPagina`, `TituloPagina`, `@hookform/resolvers` e `zod` (já instalados). Rotas `/cadastros/unidades` e `/cadastros/periodicidades` já existem com o texto vazio. Faltam: armazenamento em memória e as três rotas novas.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Exemplos iniciais | Os valores da lista do usuário; Unidade (%, R$, un.) e Periodicidade (mensal, trimestral, anual) são sugestões | CA-01 | Decidido |
| Ícones do menu das três telas novas | Ainda não usados no menu: Categorias `Tags`, Polaridades `ArrowUpDown`, Métodos `Sigma` | CA-07 | Decidido (padrão do plano) |
| Armazenamento | `src/lib/colecao-em-memoria.ts`, sem biblioteca nova | CA-06 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/lib/` | `colecao-em-memoria.ts` (coleção com `listar`, `adicionar`, `assinar`) e `use-colecao-em-memoria.ts` (hook sobre `useSyncExternalStore`) |
| `src/features/cadastros-auxiliares/` | `CadastroAuxiliar` (cartão + tabela + gaveta), `FormularioCadastroAuxiliar`, schema Zod gerado pelo rótulo, `cadastros/<nome>.ts` (uma configuração por cadastro) |
| `src/app/routes/` | uma rota fina por cadastro, montando cabeçalho e `<CadastroAuxiliar cadastro={…} />` |
| `config/paths.ts`, `rotas-publicas.tsx`, `nav-config.tsx` | rotas novas e itens do menu |

**Contrato para adicionar um auxiliar:** um arquivo de configuração (`rotuloCampo`, `nomeItem`, exemplos), exportado pelo `index.ts` da feature, mais a rota fina, `paths`, `rotas-publicas`, menu e teste de rotas.

## 6. HTTP, rotas e persistência

Sem HTTP. Dados em memória durante a sessão da aba; recarregar volta aos exemplos.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | Pedido | Dada a tela de um cadastro, então a tabela lista os exemplos iniciais | `cadastro-auxiliar.test.tsx` › "CA-01: …" | Integração |
| CA-02 | Pedido | Quando clicar em "Novo cadastro", então abre a gaveta com o campo do cadastro (Nome ou Descrição) | `cadastro-auxiliar.test.tsx` › "CA-02: …" | Integração |
| CA-03 | Pedido | Quando salvar com o campo vazio, então mostra o erro no campo e a gaveta continua aberta | `cadastro-auxiliar.test.tsx` › "CA-03: …" | Integração |
| CA-04 | Pedido | Quando salvar com valor válido, então a gaveta fecha e a linha aparece na tabela | `cadastro-auxiliar.test.tsx` › "CA-04: …" | Integração |
| CA-05 | Pedido | Quando cancelar, então a gaveta fecha, nada é incluído e reabrir mostra o campo vazio | `cadastro-auxiliar.test.tsx` › "CA-05: …" | Integração |
| CA-06 | Decisão 6 | A coleção em memória lista os iniciais, inclui itens, notifica quem assina e mantém a lista imutável | `colecao-em-memoria.test.ts` › "CA-06: …" | Unidade |
| CA-07 | Pedido | Cada tela tem rota, título na página e na aba, cabeçalho e item no menu do grupo Cadastros | `src/app/router.test.tsx` › "CA-07: …" | Integração |

Cada novo auxiliar herda CA-01 a CA-05 da base genérica; ao adicioná-lo, só entram os testes de CA-07 (e uma verificação da configuração, se houver regra própria).

## 8. Sequência de implementação

1. Base: testes e implementação de `colecao-em-memoria` e do hook (CA-06).
2. Componentes genéricos e schema (CA-01 a CA-05), testados com a configuração de Unidades.
3. Unidades de medida: configuração, rota, teste de rota (CA-07).
4. Um chat por cadastro restante, na ordem: Periodicidades, Categorias, Polaridades, Métodos de consolidação.

## 9. Definição de conclusão

- Testes relacionados passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo.
- `npm run lint` e `npm run build` sem erros.
- `execution-01-cadastros-auxiliares.md` preenchido.
