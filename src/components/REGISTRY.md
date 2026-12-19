# Registro de componentes compartilhados

Consulte antes de criar um componente em `components/` e atualize ao criar ou estender um (exceto `ui/`).

| Componente | Import | Uso |
|---|---|---|
| `Botao` | `@/components/design-system` | Ação. `variante`: `primario`, `secundario`, `destrutivo`, `fantasma`; `tamanho`: `pequeno`, `medio`, `grande`, `icone` (só ícone: exige `aria-label`). |
| `Cartao` | `@/components/design-system` | Moldura de totalizadores, gráficos e tabelas. `titulo` e `acoes` opcionais (sem os dois, não há cabeçalho); `nivelTitulo` (2 a 6, padrão 3). Com título, a região é nomeada por ele. |
| `CampoSelecao` | `@/components/design-system` | Select de escolha única (shadcn/Radix em `ui/select.tsx`) na `MolduraCampo`. Props: `rotulo`, `opcoes` (`valor`, `rotulo`, `desabilitada`, `icone`), `valor`, `aoMudar`, `orientacao`, `ajuda`, `erro`, `disabled`. Em formulários, use `Controller`. |
| `CampoTexto` | `@/components/design-system` | Campo de texto com rótulo dentro da borda (`MolduraCampo`, reutilizada pelo select). Props nativas do `<input>` e `ref`; `ajuda`, `erro` (com `aria-invalid` e `role="alert"`) e `fim` (elemento no fim). Compatível com `register`. |
| `Logo` | `@/components/design-system` | Marca FI Group (SVG recortado, nome acessível "FI Group"). `fundo`: `claro` (preto) ou `escuro` (branco); `versao` força `preto`, `branco`, `colorido`, `azul` ou `negativo-azul`. As versões azuis estão em transição; o cabeçalho usa a `azul`. |
| `AppShell` | `@/components/layouts/app-shell` | Cabeçalho e área de conteúdo de todas as páginas. |
| `TituloPagina` | `@/components/layouts/titulo-pagina` | Título da aba, `Página \| FI KPI`. Obrigatório em toda rota. |
| `ErroRota` | `@/components/errors/erro-rota` | Tela de erro inesperado do router. |
| `Logo` (cabeçalho) | `@/components/layouts/app-shell` | O `AppShell` mostra o logo da FI no cabeçalho, com link para o início. |
