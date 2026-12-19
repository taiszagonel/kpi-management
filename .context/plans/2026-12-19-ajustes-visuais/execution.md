# Execução — Ajustes visuais das telas, tabelas e barra lateral

Data: 2026-12-19. Plano: [plan.md](plan.md). Não há `RF-*` nesta entrega (origem: pedido do usuário).

## Entregue

- **Etapa 1:** label de `MolduraCampo` em `font-semibold`; regra base em `index.css` com `cursor: pointer` para `button` habilitado.
- **Etapa 2:** `DicaNome` virou `Dica` em `@/components/design-system` (`rotulo`, `lado`, `desativada`, provider próprio); usada no grupo Cadastros recolhido (some com o painel aberto), nos itens e no topo da barra, e nas ações de linha de KPIs e cadastros auxiliares.
- **Etapa 3:** cabeçalhos de coluna e "Ações" em `font-bold`; ordenação removida (`CabecalhoOrdenavel`, `ordenarLinhas` e seu teste, `valorOrdenacao`, tipos `Direcao` e `Ordenacao`, ícones sem uso).
- **Etapa 4:** `CabecalhoPagina` ganhou `acoes`; `KpisCadastro` e `CadastroAuxiliar` recebem `titulo` e `descricao`, montam cabeçalho e conteúdo e põem "Novo cadastro" no cabeçalho; o `Cartao` perdeu o título. As 6 rotas só informam título e descrição.
- Atualizados: `/design-system` (botões com `Dica`, cabeçalho com ação), `REGISTRY.md`, `routing.md` e `design-system.md`.

## Critérios

| CA | Validado por |
|---|---|
| CA-05, CA-07, CA-08 | `e2e/ajustes-visuais.spec.ts` |
| CA-02 | `grupo-navegacao.test.tsx` › "CA-02" |
| CA-03 | `cadastro-auxiliar-acoes.test.tsx` › "CA-03" |
| CA-04 | `cadastro-auxiliar.test.tsx`, `kpis-cadastro.test.tsx`, `cabecalho-pagina.test.tsx`; sem rolagem horizontal em 375 px por `e2e/cabecalho-pagina.spec.ts` (já existente) |
| CA-06 | `tabela.test.tsx` › "CA-06" e `kpis-cadastro.test.tsx` |

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components src/features src/app src/lib` | 146 passando |
| Cobertura dos arquivos alterados | 96,9% linhas / 98,1% branches / 96,6% funções / 97,4% statements (menores: `grupo-navegacao.tsx` e `item-navegacao.tsx`, trechos já existentes fora desta entrega) |
| E2E: ajustes-visuais, cabecalho-pagina, barra-lateral, cadastros-kpi, componentes-dados | passando |
| `npm run lint` e `npm run build` | sem erros |

## Pendências

- **CA-01 (marca-d'água) revertido a pedido do usuário:** a logo voltou à posição original (`right-4 bottom-0 translate-y-1/4`) e o teste e2e correspondente foi removido.
- `e2e/design-system.spec.ts` › "navega pelas seções por teclado" falha (foco em `#logo`), **também sem estas alterações** (conferido com `git stash`); não investigado.
- Testes manuais no Chrome (etapa 4 do SDD) não executados: exigem login do usuário em DEV/QA.
- O e2e rodou com uma config temporária (servidor já ativo na porta 5173), removida ao final.
- Nada commitado; aguardo seu pedido.
