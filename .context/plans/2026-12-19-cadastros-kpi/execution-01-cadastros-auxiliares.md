# Execução — Cadastros auxiliares

Data: 2026-12-19. Plano: [plan-01-cadastros-auxiliares.md](plan-01-cadastros-auxiliares.md). Implementação em `src/features/cadastros-auxiliares/` e `src/lib/`.

## Funcionalidades entregues

| Cadastro | Situação |
|---|---|
| Unidades de medida (`/cadastros/unidades`, *Nome*) | **Concluído** (listagem, "Novo cadastro" em gaveta, validação, cancelar) |
| Periodicidades (`/cadastros/periodicidades`, *Descrição*) | **Concluído** (mesma base; exemplos Mensal, Trimestral, Anual) |
| Categorias (`/cadastros/categorias`, *Nome*) | **Concluído** (exemplos Resultado, Eficiência, Qualidade; ícone `Tags` como `IconeCategorias`) |
| Polaridades (`/cadastros/polaridades`, *Descrição*) | **Concluído** (exemplos "Quanto mais, melhor" e "Quanto menos, melhor"; ícone `ArrowUpDown` como `IconePolaridades`) |
| Métodos de consolidação (`/cadastros/metodos-consolidacao`, *Descrição*) | **Concluído** (exemplos Soma, Média, Último valor; gaveta "Novo método de consolidação"; ícone `Sigma` como `IconeMetodosConsolidacao`) |

Os cinco auxiliares do plano 01 estão entregues e verificados.

Base reutilizável: `src/lib/colecao-em-memoria.ts` e `use-colecao-em-memoria.ts`; na feature, `CadastroAuxiliar` (cartão + tabela + gaveta), `FormularioCadastroAuxiliar`, `criarItemAuxiliarSchema` e `criarCadastroAuxiliar`.

**Como adicionar um auxiliar:** (1) `cadastros/<nome>.ts` com `criarCadastroAuxiliar({ rotuloCampo, tituloLista, tituloGaveta, exemplos })`; (2) exportar a configuração em `index.ts`; (3) rota fina em `app/routes/<nome>.tsx` (`TituloPagina`, `CabecalhoPagina`, `<CadastroAuxiliar cadastro={…} />`); (4) `config/paths.ts`, `rotas-publicas.tsx`, item de menu em `nav-config.tsx` (ícone novo em `components/icons`); (5) casos em `router.test.tsx`.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/app src/lib src/features/cadastros-auxiliares` | 6 arquivos, 32 testes passando |
| cobertura de `src/features/cadastros-auxiliares/**` e `colecao-em-memoria` | linhas 100%, branches 100%, funções 92,3%, statements 96,29% |
| `npm run lint` | sem erros |
| `npm run build` | sem erros (aviso de chunk > 500 kB já existente) |

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-01 a CA-05 | `src/features/cadastros-auxiliares/components/cadastro-auxiliar.test.tsx` |
| CA-06 | `src/lib/colecao-em-memoria.test.ts` |
| CA-07 (Unidades, Periodicidades, Categorias, Polaridades, Métodos de consolidação) | `src/app/cadastros-auxiliares-rotas.test.tsx` › "CA-07: Unidades de medida…", "CA-07: Periodicidades…", "CA-07: Categorias…", "CA-07: Polaridades…", "CA-07: Métodos de consolidação…" (título, descrição, menu, listagem e gaveta; fora de `router.test.tsx`, que está no limite de 100 linhas) |

## Commits

Nenhum ainda.

## Pendências

| ID | Situação |
|---|---|
| Nenhuma pendência de implementação do plano 01 | Plano 01 executado por inteiro |
| Etapa 4 (testes manuais) | Não executada (dados em memória; a verificação manual fica para quando houver API) |
