# Rotas e navegação

> As rotas sem login ficam em `src/app/rotas-publicas.tsx`. Tudo o mais fica em `src/app/rotas-protegidas.tsx`, atrás do guard de sessão `src/app/guarda-sessao.ts` (sem sessão, vai a `/login?destino=…`). Ferramentas internas (design system, sandboxes) ficam fora de produção. Ajuste os nomes dos arquivos abaixo se o projeto adotar outra organização, e mantenha esta regra em dia.

- Rotas ficam em `src/app/routes/`, uma página por rota, e permanecem finas: montam o layout e compõem componentes da feature. Regras de negócio e acesso HTTP ficam na feature.
- O conteúdo de toda página em `src/app/routes/` fica dentro de `ConteudoPagina` (o `AppShell` não dá margem). As telas de cadastro abrem com `CabecalhoPagina` e `ConteudoPagina sobreposto`, montados pelo componente da feature (que recebe `titulo` e `descricao` da rota) porque o botão "Novo cadastro" fica no cabeçalho e controla a gaveta (ver o [registro de componentes](../../src/components/REGISTRY.md)).
- A tela de login (`/login`) é a exceção: ocupa a tela toda, fora do `AppShell` (montada em `src/app/router.tsx`), e por isso não usa `ConteudoPagina`.
- O título da aba segue o padrão `Página | FI KPI`: toda página em `src/app/routes/` renderiza o componente de título do projeto (por exemplo `<TituloPagina pagina="…" />`), sem `<title>` escrito à mão, e a rota entra no teste de títulos do router.
- Ao adicionar uma rota, atualize:
  - `src/config/paths.ts` (rotas tipadas);
  - `src/app/rotas-protegidas.tsx` (ou `src/app/rotas-publicas.tsx`, se a rota não exigir login);
  - a página em `src/app/routes/`;
  - a configuração do menu de navegação, se a tela tiver item no menu, com ícone ainda não usado no menu (ver [icons.md](icons.md)).
- O acesso à tela segue a permissão exigida na spec, no menu e no endereço.

Veja a [estrutura de pastas](folder-structure.md) para a responsabilidade de cada camada.
