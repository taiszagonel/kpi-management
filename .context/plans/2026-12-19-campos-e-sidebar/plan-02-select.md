# Plano de implementação — Campos e sidebar — Select

Data: 2026-12-19. Situação: aprovado, execução não iniciada. Registro futuro: `execution-02-select.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega o `CampoSelecao`, de escolha única. Fora: busca, escolha múltipla e carregamento de opções pelo servidor.

**Depende de:** plano 01 (`MolduraCampo`).

**Habilita:** formulários e filtros.

Fontes:

- Referência visual: [input-and-select.png](../../design-refs/components/input-and-select.png)
- Componente compartilhado sem spec funcional: os critérios deste plano substituem os `RF-*`, e a etapa 1 do SDD é pulada.
- Regras: [design-system.md](../../rules/design-system.md), [code-limits.md](../../rules/code-limits.md), [icons.md](../../rules/icons.md) e [folder-structure.md](../../rules/folder-structure.md).

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/components/design-system/campo` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/campos.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/components/design-system/campo/**" src/components/design-system/campo`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

Exceção prevista na diretriz 4: criar estes componentes compartilhados é o próprio pedido do usuário.

## 3. Diagnóstico do projeto

- `radix-ui` e o `components.json` do shadcn já existem; `src/components/ui/` está vazia.
- O jsdom não tem captura de ponteiro nem `scrollIntoView`, usados pelo Radix.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Base do componente | Select do shadcn em `components/ui/`, gerado pelo CLI e sem edição manual, exceto o import de `cn` | todos | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/ui/select.tsx` | Gerado pelo CLI do shadcn |
| `src/components/design-system/campo/campo-selecao.tsx` | Composição do Select com a `MolduraCampo`: `opcoes`, `valor`, `aoMudar`, orientação, erro e desabilitado |
| `src/components/design-system/campo/opcao-selecao.tsx` | Opção com imagem ou ícone opcional |
| `src/testing/setup-tests.ts` | Substitutos mínimos das APIs ausentes no jsdom |
| `src/features/design-system/` | Exemplos em `secao-campos.tsx` |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência. No React Hook Form, usa `Controller`.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-02.01 | CS-05 | Dado o select, quando uso só o teclado, então abro, navego e escolho uma opção | `src/components/design-system/campo/campo-selecao.test.tsx` › "escolhe uma opção por teclado" | Componente |
| CA-02.02 | CS-06 | Dado o select sem valor, quando renderizo, então vejo o texto de orientação | `src/components/design-system/campo/campo-selecao.test.tsx` › "mostra a orientação sem valor" | Componente |
| CA-02.03 | CS-07 | Dado erro ou desabilitado, quando renderizo, então a mensagem é associada ao campo e o desabilitado não abre | `src/components/design-system/campo/campo-selecao.test.tsx` › "associa o erro" e "não abre desabilitado" | Componente |
| CA-02.04 | CS-08 | Dada uma opção desabilitada, quando tento escolhê-la, então o valor não muda | `src/components/design-system/campo/campo-selecao.test.tsx` › "ignora opção desabilitada" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Gerar o Select pelo CLI e completar o `setup-tests.ts`.
2. Criar o `CampoSelecao` com orientação e teclado (CA-02.01, CA-02.02).
3. Adicionar erro, desabilitado e opção desabilitada (CA-02.03, CA-02.04).
4. Criar a demonstração.
5. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
6. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
7. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-02-select.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
