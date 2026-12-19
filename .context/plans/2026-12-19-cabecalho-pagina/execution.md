# Execução — Cabeçalho de página nos cadastros

Data: 2026-12-19. Plano: [plan.md](plan.md).

## Entregue

- Estilo `text-titulo-destaque` (3,75 rem, peso 600) em `src/styles/tema.css`, `src/lib/utils.ts` (para o `cn` não descartar) e na tipografia da página `/design-system`.
- `CabecalhoPagina` (`secao`, `titulo`, `descricao`, `nivelTitulo`) e `ConteudoPagina` (`sobreposto`) em `src/components/layouts/`.
- `AppShell`: `<main>` sem margem nem largura máxima, marcado como `@container`. A barra lateral perdeu o `border-r`, para o cabeçalho encostar no menu.
- Rotas de KPIs, Unidades e Periodicidades com o cabeçalho e o conteúdo sobreposto; Dashboard, página não encontrada e design system envolvidos em `ConteudoPagina` (visual igual ao anterior).
- Página `/design-system`: seção "Cabeçalho de página" (13 seções). Registro de componentes e regras `design-system.md` e `routing.md` atualizados.
- Teste primeiro: CA-01, CA-02, CA-05 e CA-06 falharam antes da implementação (vermelho) e passaram depois.
- Risco descoberto na conferência visual: a página `/design-system` ficou com dois `h1` (o dela e o do exemplo). Corrigido com `nivelTitulo`, com teste próprio (CA-02).
- `e2e/design-system.spec.ts`: a lista de seções da navegação por teclado ganhou "cabecalho-pagina".

## Critérios

CA-01 a CA-07 validados (tabela do plano). Não há `RF-*` nesta entrega.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/layouts src/app src/lib src/features/design-system` | 41 passando |
| Cobertura dos arquivos novos e alterados (`CabecalhoPagina`, `ConteudoPagina`, `AppShell`, `BarraLateral`, rotas de cadastro, início, não encontrada e design system, seção nova, `utils.ts`) | linhas 100% / branches 100% / funções 100% / statements 100% |
| E2E: cabecalho-pagina, design-system, inicio e barra-lateral | 18 passando, contra o servidor de desenvolvimento já ativo na porta 5173 (config temporária fora do projeto, na pasta temporária da sessão) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros |

Capturas conferidas: KPIs (1440 px), Unidades (1920 px), Periodicidades (celular), Dashboard e a seção no design system nos dois temas.

## Pendências

- Textos das descrições das três telas são sugestões: confirmar com o negócio.
- Contadores com filtro por situação, "Novo …" e "Exportar" ficaram de fora, por falta de especificação das telas.
- A sandbox visual (`src/features/sandbox/`, rotas `/sandbox/*`, ícones só dela) foi removida depois da entrega, a pedido do usuário; ela não estava no git.
- Testes manuais (etapa 4) não executados: exigem DEV/QA e login do usuário.
- Sem commits; aguardando o pedido do usuário.
