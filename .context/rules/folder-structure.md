# Estrutura de pastas

O projeto segue a arquitetura **feature-based**: o código é organizado por domínio de negócio (`features/`), e o que é compartilhado fica em camadas genéricas. Toda pasta ou arquivo novo deve seguir esta estrutura.

> Os arquivos citados como exemplo (`api-client.ts`, `env.ts`, `error-boundary.tsx`, `app-shell.tsx`…) são o destino de cada responsabilidade; nem todos existem desde o início.

Alias `@/` → `src/` (definido em `vite.config.ts`, `tsconfig.json` e `tsconfig.app.json`). Use sempre o alias em imports entre camadas.

## 1. Visão geral

```
fi_kpi_v1/
├── e2e/                  # testes E2E (Playwright)
└── src/
    ├── main.tsx          # entrypoint do Vite
    ├── index.css         # Tailwind e imports dos estilos
    ├── styles/           # fontes, cores (claro/escuro), tema, tipografia, forma, movimento e rolagem
    ├── app/              # bootstrap da aplicação e rotas
    ├── assets/           # imagens, fontes e arquivos estáticos
    ├── components/       # componentes compartilhados entre features
    ├── config/           # configuração global (env, rotas tipadas, endpoints)
    ├── features/         # um diretório por domínio de negócio
    ├── hooks/            # hooks compartilhados
    ├── lib/              # bibliotecas pré-configuradas (axios, react-query, cn)
    ├── stores/           # stores globais de estado de UI
    ├── testing/          # infraestrutura de testes (setup, render, MSW)
    ├── types/            # tipos compartilhados
    └── utils/            # funções utilitárias compartilhadas
```

## 2. Responsabilidade de cada pasta

| Pasta | O que entra | Exemplos |
|---|---|---|
| `app/` | Providers, router e as páginas (rotas). Nenhuma regra de negócio. | `app.tsx`, `provider.tsx`, `router.tsx` |
| `app/routes/` | Uma página por rota — **casca fina** que monta o layout e compõe componentes das features. Exporta `<Nome>Route`. | `inicio.tsx`, `login.tsx`, `root.tsx` |
| `components/ui/` | Componentes gerados pelo shadcn. **Não editar à mão** — estender por composição. | `button.tsx`, `dialog.tsx` |
| `components/layouts/` | Estrutura de página e navegação (a barra lateral fica em `barra-lateral/`). | `app-shell.tsx`, `nav-config.tsx` |
| `components/forms/` | Blocos compartilhados de telas de formulário. | `form-page-header.tsx`, `form-actions-footer.tsx` |
| `components/lists/` | Blocos compartilhados de telas de listagem. | `list-page-header.tsx`, `list-pagination.tsx` |
| `components/design-system/` | Componentes base do design system (botão, campo, abas, cartão…), com `index.ts` e testes ao lado. Ver [design-system.md](design-system.md). | `botao.tsx`, `campo-texto.tsx` |
| `components/icons/` | Ponto único de import dos ícones (ver [icons.md](icons.md)). | `index.ts` |
| `components/errors/` | Tratamento de erro de UI. | `error-boundary.tsx` |
| `config/` | `env.ts` (validação Zod das variáveis de ambiente), `paths.ts` (rotas tipadas), `endpoints.ts` e `chaves-consulta.ts` (chaves do TanStack Query). | — |
| `lib/` | Clientes e libs configurados para o projeto. | `api-client.ts`, `react-query.ts`, `utils.ts` (`cn`) |
| `hooks/`, `stores/`, `types/`, `utils/` | Código genérico usado por **2+ features**. | `types/api.ts` |
| `testing/` | Setup do Vitest, `render` com providers e handlers MSW. | `setup-tests.ts`, `test-utils.tsx`, `mocks/handlers.ts` |

## 3. Estrutura de uma feature

```
src/features/<dominio>/
├── api/          # funções HTTP (apiClient) e hooks do TanStack Query
├── components/   # componentes do domínio (tabelas, formulários, dialogs)
├── hooks/        # hooks específicos do domínio
├── schemas/      # schemas Zod (formulários e validações)
├── types/        # tipos do domínio
├── utils/        # funções puras do domínio
└── index.ts      # API pública da feature (contrato)
```

- Crie **apenas as subpastas necessárias** — nenhuma é obrigatória além de `index.ts`.
- O nome da pasta é o domínio em **português**, no plural e em kebab-case: `equipamentos`, `ordens-servico`.
- Features atuais: `design-system` (página `/design-system`, só fora de produção) e `autenticacao` (tela `/login` com login fixo da POC: usuário e senha das variáveis `VITE_POC_USUARIO` e `VITE_POC_SENHA`, sessão em `localStorage` (`fi-kpi:sessao`) e guard de `app/guarda-sessao.ts`; não é segurança real, pois as variáveis `VITE_*` vão para o navegador). `cadastros-auxiliares` (listagem e formulário em gaveta genéricos dos cadastros auxiliares, a partir de `/cadastros/unidades`; dados em memória via `lib/colecao-em-memoria.ts`, gravados no `localStorage` quando a coleção tem chave) e `kpis` (a meta vale para o período da periodicidade e o realizado é calculado pelos lançamentos do período atual, em `utils/periodo.ts` e `utils/apurar.ts`; cadastro de KPI em gaveta com quatro blocos, em `/kpis` (o endereço antigo `/cadastros/kpis` redireciona); usa os cadastros auxiliares só por `@/features/cadastros-auxiliares`). e relatório de um KPI em `/kpis/:id` (`RelatorioKpi`: resumo, ajuste do realizado por competência (mês/ano), realizado por competência em barras, evolução em linha com a zona da meta, histórico de lançamentos e ficha; exporta em PDF pela impressão; `calcularAtingimentos` e os formatadores de valor ficam em `kpis`) e `dashboard` (acompanhamento dos KPIs ativos em `/`, com gráficos por categoria, periodicidade e realizado / meta; lê os KPIs só por `@/features/kpis`). `sandbox` (comparação de variantes visuais com dados fictícios, em `/sandbox/realizado-competencia` e `/sandbox/evolucao-realizado`, só fora de produção e sem item no menu). Liste aqui cada feature criada e sua rota principal.

### O `index.ts` é o contrato

Exporte o mínimo necessário (componentes públicos + tipos). O que não está no `index.ts` é detalhe interno e pode ser renomeado, movido ou removido livremente.

## 4. Nomenclatura de arquivos

| Tipo | Padrão | Exemplo |
|---|---|---|
| Arquivos e pastas | kebab-case | `excluir-equipamento-dialog.tsx` |
| Componentes | `.tsx`, export nomeado em PascalCase | `export function EquipamentosTabela` |
| Schemas | `<nome>-schema.ts` | `equipamento-formulario-schema.ts` |
| Rotas | `app/routes/<slug>.tsx` → `<Nome>Route` | `equipamentos.tsx` → `EquipamentosRoute` |
| Testes unitários/integração | ao lado do arquivo testado, `.test.ts(x)` | `equipamento-formulario-schema.test.ts` |
| Testes E2E | `e2e/<fluxo>.spec.ts` | `e2e/equipamentos.spec.ts` |

## 5. Regras de dependência

Forçadas pelo ESLint (`import-x/no-restricted-paths`) — o lint falha se forem violadas.

```
app/  ──►  features/  ──►  components/ · hooks/ · lib/ · stores/ · types/ · utils/ · config/
```

As setas indicam quem **pode** importar de quem. O fluxo nunca é inverso.

1. `features/` **não** importa de `app/` — feature não conhece rotas; inverta a dependência (props/callbacks).
2. Código compartilhado (`components/`, `hooks/`, `lib/`, `stores/`, `types/`, `utils/`) **não** importa de `features/` nem de `app/` — use composição (props/slots) ou promova a lógica para `lib/`.
3. Uma feature **não** importa de outra por caminho interno — só pela API pública:

   ```ts
   // ✅
   import { EquipamentosTabela } from '@/features/equipamentos'
   // ❌
   import { EquipamentosTabela } from '@/features/equipamentos/components/equipamentos-tabela'
   ```

   As zonas são geradas dinamicamente em `eslint.config.js` (`readdirSync('./src/features')`), então **criar uma pasta em `src/features/` já cria a zona de isolamento**.

`testing/` é exceção proposital: pode importar de qualquer camada, pois o `test-utils.tsx` precisa montar os providers da aplicação.

## 6. Onde colocar código novo

Regra de promoção: **por uso, não por previsão**.

| Situação | Onde fica |
|---|---|
| Usado por uma única tela/feature | Dentro da feature (`features/<dominio>/...`) |
| Usado por 2+ features | Promover para `components/`, `hooks/`, `lib/`, `types/` ou `utils/` |
| Markup exclusivo de uma página, sem regra de negócio | Na própria rota (`app/routes/<slug>.tsx`) |
| Componente shadcn novo | `components/ui/` via CLI do shadcn |

Ao criar ou estender um componente compartilhado em `components/` (exceto `ui/`), **leia e atualize `src/components/REGISTRY.md`**.
