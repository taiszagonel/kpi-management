# Plano de implementação — Fonte do design system

Data: 2026-12-19. Situação: aprovado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Trocar a Jost pela Plus Jakarta Sans em todo texto da aplicação, seguindo o desenho de letras da referência `.context/design-refs/components/sidebar.png`. Tamanhos, cores e layout não mudam. Fora do escopo: logo e ícones.

Fontes: `.context/design-refs/components/sidebar.png`, `.context/design-refs/typography/instructions.png` e [regras do design system](../../rules/design-system.md). Não há `RF-*`: a mudança é de design system.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- A fonte é definida só em `--font-sans` (`src/styles/tema.css`) e importada em `src/index.css`; nenhum componente fixa família, então todos herdam.
- Pesos usados: 300 a 900 na amostra de `dados/marca.ts`; o app usa 500 e 600.
- Largura do rótulo de destaque do gráfico é estimada (7 px por caractere).

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Fonte da referência parece ser a Gilroy (comercial) | Usar Plus Jakarta Sans (OFL), pelo pacote `@fontsource-variable/plus-jakarta-sans`; com licença da Gilroy, troca-se o pacote e a pilha | CA-01 a CA-04 | Decidido (usuário mandou executar o plano) |
| Guia da marca manda Century Gothic | Seguir a referência da sidebar | CA-01 | Decidido |
| Peso 900 inexistente (a fonte vai a 800) | Remover "Black" da amostra | CA-01 | Decidido |

## 5. Arquitetura e reutilização

Alterações em `package.json`, `src/index.css`, `src/styles/tema.css`, `tabular-nums` na `Tabela` e no `Totalizador`, `src/features/design-system/` (tipografia e dados), `e2e/` e `.context/rules/design-system.md`.

## 6. HTTP, rotas e persistência

Não se aplica.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Dado a página, quando a leio, então a fonte nova carrega nos pesos 300 a 800 e em itálico | `e2e/design-system.spec.ts` › "mostra as cores, os gradientes e a fonte da marca" | E2E |
| CA-02 | Dado botão, campo, tabela e barra lateral, então a família computada é a nova | `e2e/design-system.spec.ts` › "aplica a fonte nova nos componentes" | E2E |
| CA-03 | Dado valores numéricos na tabela e nos totalizadores, então usam algarismos tabulares | `e2e/design-system.spec.ts` › "aplica a fonte nova nos componentes" | E2E |
| CA-04 | Dado 375 e 1280 px, então não há rolagem horizontal | `e2e/design-system.spec.ts` › "não rola na horizontal" (existente) | E2E |

## 8. Sequência de implementação

1. Ajustar o E2E (vermelho). 2. Trocar pacote, imports e `--font-sans`. 3. `tabular-nums`. 4. Revisar cortes de texto. 5. Atualizar página, regra e registro.

## 9. Definição de conclusão

- E2E de design system, campos, dados e barra lateral passando; Vitest dos arquivos alterados.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido.
