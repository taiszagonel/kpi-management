# Registro de componentes compartilhados

Consulte antes de criar um componente em `components/` e atualize ao criar ou estender um (exceto `ui/`).

| Componente | Import | Uso |
|---|---|---|
| `Botao` | `@/components/design-system` | Ação. `variante`: `primario`, `secundario`, `destrutivo`; `tamanho`: `pequeno`, `medio`, `grande`. |
| `Logo` | `@/components/design-system` | Marca FI Group (SVG recortado, nome acessível "FI Group"). `fundo`: `claro` (preto) ou `escuro` (branco); `versao` força `preto`, `branco`, `colorido`, `azul` ou `negativo-azul`. As versões azuis estão em transição; o cabeçalho usa a `azul`. |
| `AppShell` | `@/components/layouts/app-shell` | Cabeçalho e área de conteúdo de todas as páginas. |
| `TituloPagina` | `@/components/layouts/titulo-pagina` | Título da aba, `Página \| FI KPI`. Obrigatório em toda rota. |
| `ErroRota` | `@/components/errors/erro-rota` | Tela de erro inesperado do router. |
| `Logo` (cabeçalho) | `@/components/layouts/app-shell` | O `AppShell` mostra o logo da FI no cabeçalho, com link para o início. |
