# Execução — Dashboard

Data: 2026-12-19. Plano: [plan.md](plan.md). Não há `RF-*` nesta entrega (tela sem spec; origem: pedido do usuário e decisões da seção 4 do plano).

## Entregue

- **`kpis`:** campo obrigatório `realizado` (valor inicial 0) no tipo, schema, conversão, formulário (bloco Medição) e visualização; dois KPIs ativos novos nos exemplos (`E-02`, `Q-02`, outras categorias e periodicidades); `index.ts` exporta `useKpis`, `Kpi`, `STATUS_KPI` e `colecaoKpis` (esta última para os testes do dashboard mudarem os dados, já que uma feature só importa a outra pela API pública).
- **`dashboard` (nova):** `PainelKpis` com os cartões "KPIs por categoria" (pizza), "KPIs por periodicidade" e "Realizado / meta" (barras com linha de meta em 100%, polaridade junto de cada KPI e aviso de meta zero); funções puras de filtro por status, agrupamento (com par cor + ícone por categoria) e atingimento.
- **Design system (após a revisão visual):** tokens `categoria-1` a `categoria-8` e `categoria-N-foreground` (contraste ≥ 3:1 nos dois temas e checagem de daltonismo), `grafico-barra` e `grafico-meta`; 8 ícones novos em `@/components/icons`. O `GraficoPizza` e a extensão do `GraficoBarras`, feitos antes da revisão, foram removidos.
- **Visual escolhido numa sandbox (removida):** título com número (C), meia-lua de categorias (C), colunas de periodicidade (B) e painel de números de realizado / meta (C), em SVG e HTML da própria feature.
- **Rota `/`:** `InicioRoute` fina, com `CabecalhoPagina` ("Acompanhamento").
- Documentação: `REGISTRY.md`, `/design-system` (pizza e barras com referência), `design-system.md` (tokens) e `folder-structure.md` (feature nova).

## Critérios

| CA | Validado por |
|---|---|
| CA-01 | `router.test.tsx` › "CA-01: mostra em / (Dashboard) a descrição e a seção no cabeçalho" e o teste de títulos |
| CA-01b | `e2e/cabecalho-pagina.spec.ts` › "CA-01b" (1280 e 1920 px) |
| CA-02, CA-07 | `painel-kpis.test.tsx` › "CA-02" e "CA-07" |
| CA-03 | `agrupar-kpis.test.ts` (categoria e par cor + ícone), `arco.test.ts`, `painel-kpis.test.tsx` › "CA-02" |
| CA-09 | `painel-kpis.test.tsx` › "CA-09" |
| CA-04 | `agrupar-kpis.test.ts` › "CA-04" |
| CA-05 | `atingimento.test.ts` (4 casos), `painel-kpis.test.tsx` › "CA-05" |
| CA-06 | `kpi-schema.test.ts`, `criar-kpi.test.ts`, `kpis-cadastro-edicao.test.tsx` › "CA-06", `kpis-cadastro-acoes.test.tsx` (visualização) |
| CA-08 | `e2e/dashboard.spec.ts` (375 e 1280 px) |

Testes extras por risco real: geometria da meia-lua (`arco.test.ts`) e formatação de valores e plurais (`formatar.test.ts`).

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run` em `src/features/dashboard`, `src/features/kpis`, `src/features/design-system`, `src/app` e `src/components` | 150 passando |
| Cobertura de `src/features/dashboard` | 98,1% statements / 96,3% branches / 96,2% funções / 98,8% linhas |
| E2E: dashboard, cabecalho-pagina, inicio, cadastros-kpi, componentes-dados | passando |
| `npm run lint` e `npm run build` | sem erros |
| Conferência visual (claro, escuro e 375 px) | feita contra o servidor local; referência `charts.png` |

## Pendências

- Testes manuais no Chrome (etapa 4 do SDD) e `test-report.md`: não executados; exigem o login do usuário em DEV/QA.
- `e2e/design-system.spec.ts` › "navega pelas seções por teclado" falha antes desta entrega: a lista do teste não tem a seção `dialogo-confirmacao`, que existe em `secoes.ts` (não corrigido, fora do escopo).
- Dados de exemplo com unidade `un.` em "Tempo médio de atendimento" (aparece como "30 un. de 24 un."); ajuste só nos exemplos, se quiser horas.
- O e2e usou uma config temporária (servidor do usuário já ativo na porta 5173), removida ao final.
- Nada commitado; aguardo seu pedido.
