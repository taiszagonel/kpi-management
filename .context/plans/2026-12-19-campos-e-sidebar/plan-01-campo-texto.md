# Plano de implementação — Campos e sidebar — Input de texto

Data: 2026-12-19. Situação: aprovado, execução não iniciada. Registro futuro: `execution-01-campo-texto.md`.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice: [README.md](README.md).

## 1. Escopo e fontes

Entrega o `CampoTexto` e a moldura que o select também usa. Fora: textarea, máscara de moeda e outros tipos de campo.

**Depende de:** nenhum.

**Habilita:** plano 02.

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

- Reutiliza os tokens `input`, `ring`, `destructive`, `muted-foreground` e `rounded-painel`.
- `controle-grande` (48 px) não comporta rótulo e valor dentro da borda.
- `foco-anel` age no próprio elemento; aqui o foco destaca a moldura, com `focus-within`.
- React Hook Form já está instalado.

## 4. Pendências e decisões

| Pendência | Decisão ou pergunta ao usuário | Critérios afetados | Situação |
|---|---|---|---|
| Azul do foco na referência | Usar o token `ring` | CA-01.03 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/components/design-system/campo/moldura-campo.tsx` | Rótulo dentro da borda, espaço no início e no fim, ajuda ou erro abaixo |
| `src/components/design-system/campo/campo-texto.tsx` | `<input>` nativo com `ref` e props nativas, compatível com `register` |
| `src/styles/tema.css`, `src/lib/utils.ts` | Altura `controle-campo`, registrada no `cn` |
| `src/features/design-system/` | `secao-campos.tsx`: normal, com elemento no fim, ajuda, erro e desabilitado |

Arquivos de até 100 linhas e funções de até 30: separe subcomponentes e funções puras quando passar disso.

## 6. HTTP, rotas e persistência

Não se aplica: os componentes recebem tudo por props, sem HTTP, rota nova nem persistência.

## 7. Critérios de aceite e testes

| CA | Origem | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01.01 | CS-01 | Dado o campo, quando clico no rótulo, então o input recebe o foco | `src/components/design-system/campo/campo-texto.test.tsx` › "foca o campo pelo rótulo" | Componente |
| CA-01.02 | CS-02 | Dado um erro, quando renderizo, então a mensagem aparece associada ao campo, com `aria-invalid` | `src/components/design-system/campo/campo-texto.test.tsx` › "associa a mensagem de erro" | Componente |
| CA-01.03 | CS-03 | Dado o campo, quando recebe foco, então a moldura inteira é destacada | `e2e/campos.spec.ts` › "destaca a moldura no foco" | E2E |
| CA-01.04 | CS-04 | Dado o campo desabilitado, quando digito, então o valor não muda | `src/components/design-system/campo/campo-texto.test.tsx` › "não aceita digitação desabilitado" | Componente |

Critérios de origem sem teste: nenhum.

## 8. Sequência de implementação

Em cada etapa, teste primeiro: vermelho → verde → refatoração.

1. Adicionar a altura ao tema e ao `cn`.
2. Criar a `MolduraCampo` e o `CampoTexto` (CA-01.01, CA-01.02, CA-01.04).
3. Criar a demonstração e o E2E de foco (CA-01.03).
4. Atualizar `src/components/REGISTRY.md` e a página `/design-system`.
5. Verificar: testes relacionados, cobertura, lint, build e comparação com a referência em DEV, nos dois temas, em 375 e 1280 px.
6. Gerar e executar o cenário manual com a skill `screen-test-scenarios`, só em DEV ou QA; escrever o relatório e o registro de execução.

## 9. Definição de conclusão

- Testes relacionados à entrega passando (sem rodar a suíte inteira) e cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros; contraste AA nos dois temas.
- `execution-01-campo-texto.md` preenchido com os critérios validados e as pendências; resultado dos testes manuais em `test-report.md`.
- Commit só quando o usuário pedir, com a skill [conventional-commits](../../skills/conventional-commits/SKILL.md).
