# Plano de implementação — Gaveta (drawer) do design system

Data: 2026-12-19. Situação: executado (ver [execução](execution.md)).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Painel lateral reutilizável (`Gaveta`) para detalhes, filtros e formulários curtos, com exemplos em `/design-system`. Fora: uso nas telas de KPIs, Unidades e Periodicidades (sem `RF-*`) e mudanças na `GavetaNavegacao` (menu do celular). Fonte: pedido do usuário e [regras do design system](../../rules/design-system.md); não há `RF-*`.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.
## 3. Diagnóstico do projeto

- Já existe `GavetaNavegacao` (Dialog), só para o menu do celular; `ui/dialog.tsx` é centralizado e não serve ao painel lateral.
- Reutilizados: `Botao`, `CampoTexto`, `CampoSelecao`, tokens (`rounded-painel`, `shadow-elevada`, `bg-card`, `bg-accent`, `bg-sidebar`), `Secao` da vitrine e `tw-animate-css`.
- Falta: base de painel lateral (`ui/sheet.tsx`) e o ícone de fechar.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Nome do componente e estilo (flutuante ou colado) | `Gaveta`, painel flutuante, conforme o plano apresentado | todos | Decidido |

## 5. Arquitetura e reutilização

`ui/sheet.tsx` (base shadcn sobre `radix-ui`), `design-system/gaveta.tsx`, `gaveta-cabecalho.tsx` e `use-devolver-foco.ts`; ícone `IconeFechar`; seção "Gaveta" da vitrine; `REGISTRY.md`.

## 6. HTTP, rotas e persistência

Não se aplica.

## 7. Critérios de aceite e testes

| CA | Critério | Teste | Nível |
|---|---|---|---|
| CA-01 | Aberta, é um diálogo nomeado pelo título, com descrição, corpo e rodapé | `src/components/design-system/gaveta.test.tsx` › "CA-01: …" (3 casos) | Componente |
| CA-02 | Esc, botão Fechar e clique fora pedem o fechamento | `gaveta.test.tsx` › "CA-02: …" | Componente |
| CA-03 | Ao fechar, o foco volta ao botão que abriu | `e2e/gaveta.spec.ts` › "CA-03: …" | E2E |
| CA-04 | Com conteúdo longo, só o corpo rola | `e2e/gaveta.spec.ts` › "CA-04: …" | E2E |
| CA-05 | 375 px: tela toda, sem rolagem horizontal; 1280 px: largura do tamanho | `e2e/gaveta.spec.ts` › "CA-05: …" | E2E |
| CA-06 | `/design-system` tem a seção e o link (14) e os exemplos abrem e fecham | `pagina-design-system.test.tsx` › "DS-06" e `secao-gaveta.test.tsx` › "CA-06: …" | Integração |

## 8. Sequência de implementação

Testes (vermelho) → `ui/sheet.tsx`, ícone e `Gaveta` → seção da vitrine → registro → verificação e capturas.

## 9. Definição de conclusão

Testes relacionados passando, cobertura ≥ 80% do código novo, `npm run lint` e `npm run build` sem erros, `execution.md` preenchido.
