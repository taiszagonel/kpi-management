# Plano de implementação — Ajustes visuais das telas, tabelas e barra lateral

Data: 2026-12-19. Situação: aprovado (item 1 revertido depois, a pedido do usuário) pelo usuário ("execute as etapas em sequência"). Execução em [execution.md](execution.md).

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md).

## 1. Escopo e fontes

Oito ajustes visuais pedidos pelo usuário, em um único plano de 4 etapas, porque são pequenos e tocam os mesmos arquivos. Não há `RF-*` (não existe spec dessas telas): a origem dos critérios é o pedido.

1. Afastar a marca-d'água (logo) do rodapé do conteúdo no mesmo valor da direita (16 px).
2. Tooltip no item "Cadastros" da barra lateral recolhida.
3. Tooltip nos botões de ação da tabela.
4. Remover o título do cartão da tabela e levar "Novo cadastro" ao cabeçalho da tela, em `justify-between` com o texto.
5. Nomes das colunas em negrito.
6. Remover a ordenação das colunas.
7. Mais peso na fonte das labels de campos e selects.
8. `cursor-pointer` nos botões.

## 2. Diretrizes obrigatórias

1. **Skills e regras.** Toda implementação ou correção no frontend segue as skills de [.context/skills/](../../skills/): `javascript-typescript`, `react-code-standards`, `react-development` e `react-test-first` (e `screen-test-scenarios` na etapa de testes manuais). Leia o `SKILL.md` de cada uma e as `references/` indicadas **antes** de escrever código, além das regras de [.context/rules/](../../rules/).
2. **Sem testes desnecessários.** Escreva apenas os testes listados na tabela de critérios de aceite ou que cubram um risco real descoberto durante a implementação (registre-o no `execution.md`). Não teste detalhes de implementação, bibliotecas de terceiros nem componentes compartilhados que já têm testes próprios, e não repita o mesmo comportamento em vários níveis. Use o nível mais barato que demonstre o critério.
3. **Execute só os testes relacionados.** Durante e ao final da entrega, rode apenas os testes dos arquivos criados ou alterados, por exemplo `npx vitest run src/features/<feature>` (ou o caminho do arquivo de teste) e, se houver E2E, `npx playwright test e2e/<fluxo>.spec.ts`; meça a cobertura desses arquivos com `npx vitest run --coverage --coverage.include="src/features/<feature>/**" src/features/<feature>`. **Não rode a suíte inteira da aplicação.** `npm run lint` e `npm run build` continuam obrigatórios.
4. **Padrão visual e componentes existentes.** Siga o padrão visual da aplicação: tokens, tipografia e componentes de [design-system.md](../../rules/design-system.md), a página `/design-system` e [icons.md](../../rules/icons.md). Use os componentes já existentes, como botões, selects, inputs, cards, tabelas, modais, feedbacks e layouts (ver `src/components/REGISTRY.md` e `@/components/design-system`). **Não crie um componente novo para algo que a aplicação já tem.** Criar ou alterar um componente compartilhado só com pedido prévio do usuário; se faltar algo, registre como pendência e pergunte antes.

## 3. Diagnóstico do projeto

- `DicaNome` (`layouts/barra-lateral/dica-nome.tsx`) já faz tooltip com `ui/tooltip.tsx`; o `TooltipProvider` está só na `BarraLateral`.
- `GrupoRecolhido` abre um `Popover`; `AcoesLinhaAuxiliar` e `AcoesLinhaKpi` usam `Botao` com `aria-label`.
- `Tabela` ordena via `CabecalhoOrdenavel`, `ordenarLinhas` e `valorOrdenacao`.
- `Cartao` exibe título e `acoes`; o botão "Novo cadastro" está nele. O estado da gaveta fica em `KpisCadastro` e `CadastroAuxiliar`.
- `MolduraCampo` usa `text-nota` (peso 400) na label.
- A marca-d'água usa `right-4 bottom-0 translate-y-1/4`.

## 4. Pendências e decisões

| Pendência | Decisão | Critérios afetados | Situação |
|---|---|---|---|
| Tooltip compartilhado fora da barra lateral | Promover `DicaNome` para `Dica` em `@/components/design-system` (pedido do usuário) | CA-02, CA-03 | Decidido |
| Cabeçalho com ação | `CabecalhoPagina` ganha `acoes` opcional (pedido do usuário) | CA-04 | Decidido |

## 5. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `components/design-system` | `Dica` (de `DicaNome`); `Tabela` sem ordenação; `MolduraCampo` com label em peso 600 |
| `components/layouts` | `AppShell` (marca-d'água), `CabecalhoPagina` com `acoes`, `GrupoNavegacao` com dica |
| `index.css` | `cursor: pointer` em botões habilitados |
| `features/kpis`, `features/cadastros-auxiliares` | Montam cabeçalho + cartão sem título; ações com dica |
| `app/routes` | Rotas só informam título e descrição |
| `/design-system`, `REGISTRY.md`, `routing.md` | Atualizados |

## 6. HTTP, rotas e persistência

Não se aplica.

## 7. Critérios de aceite e testes

| CA | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|
| CA-01 | Dada qualquer tela, então a marca-d'água fica a 16 px da direita e de baixo | `e2e/ajustes-visuais.spec.ts` › "CA-01" | E2E |
| CA-02 | Dada a barra recolhida, quando foco "Cadastros", então vejo a dica "Cadastros" | `grupo-navegacao.test.tsx` › "CA-02" | Componente |
| CA-03 | Dada uma linha, quando foco uma ação, então vejo a dica (ex.: "Editar") | `cadastro-auxiliar-acoes.test.tsx` › "CA-03" | Componente |
| CA-04 | Dada a tela de cadastro, então o botão "Novo cadastro" está no cabeçalho, o cartão não tem título e o botão abre a gaveta | `cadastro-auxiliar.test.tsx`, `kpis-rota.test.tsx` › "CA-04"; `e2e/ajustes-visuais.spec.ts` (sem rolagem horizontal em 375 px) | Componente + E2E |
| CA-05 | Dada a tabela, então os nomes das colunas estão em negrito | `e2e/ajustes-visuais.spec.ts` › "CA-05" | E2E |
| CA-06 | Dada a tabela, então os cabeçalhos não têm botão de ordenar | `tabela.test.tsx` › "CA-06" | Componente |
| CA-07 | Dado um campo, então a label tem peso 600 | `e2e/ajustes-visuais.spec.ts` › "CA-07" | E2E |
| CA-08 | Dado um botão habilitado, então o cursor é pointer; desabilitado, não | `e2e/ajustes-visuais.spec.ts` › "CA-08" | E2E |

## 8. Sequência de implementação

1. Estilos globais (CA-01, CA-07, CA-08).
2. Tooltips (CA-02, CA-03).
3. Tabela (CA-05, CA-06).
4. Cabeçalho com "Novo cadastro" (CA-04).

## 9. Definição de conclusão

- Testes relacionados passando, cobertura ≥ 80% do código novo ou alterado.
- `npm run lint` e `npm run build` sem erros.
- `execution.md` preenchido.
