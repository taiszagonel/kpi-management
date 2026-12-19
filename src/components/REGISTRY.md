# Registro de componentes compartilhados

Consulte antes de criar um componente em `components/` e atualize ao criar ou estender um (exceto `ui/`).

| Componente | Import | Uso |
|---|---|---|
| `Botao` | `@/components/design-system` | Ação. `variante`: `primario`, `secundario`, `destrutivo`, `fantasma`; `tamanho`: `pequeno`, `medio`, `grande`, `icone` (só ícone: exige `aria-label`). |
| `Cartao` | `@/components/design-system` | Moldura de totalizadores, gráficos e tabelas. `titulo` e `acoes` opcionais (sem os dois, não há cabeçalho); `nivelTitulo` (2 a 6, padrão 3). Com título, a região é nomeada por ele. |
| `Totalizadores`, `Totalizador` | `@/components/design-system` | Faixa de indicadores sem moldura (use dentro ou fora do `Cartao`). `Totalizador` recebe `rotulo`, `valor` já formatado e, opcionais, `variacao` (`valor`, `direcao` alta/queda, `avaliacao` favoravel/desfavoravel/neutra) e `comparacao`. Uma coluna abaixo de `lg`, uma linha em `lg`. |
| `GraficoArea`, `GraficoBarras` | `@/components/design-system/graficos` (fora do índice, para o `recharts` não entrar no pacote inicial) | Gráficos sem moldura (o `Cartao` dá a moldura). `GraficoArea` recebe `categorias`, `series` (`id`, `nome`, `valores`), `formatarValor`, `titulo`, `mensagemVazia` e traz legenda com caixas de seleção; `GraficoBarras` recebe `itens` (`nome`, `valor`, `icone`, `destaque`, `rotuloDestaque`) e `medida`. Ambos têm tabela equivalente para leitor de tela e respeitam `prefers-reduced-motion`. |
| `CampoSelecao` | `@/components/design-system` | Select de escolha única (shadcn/Radix em `ui/select.tsx`) na `MolduraCampo`. Props: `rotulo`, `opcoes` (`valor`, `rotulo`, `desabilitada`, `icone`), `valor`, `aoMudar`, `orientacao`, `ajuda`, `erro`, `disabled`. Em formulários, use `Controller`. |
| `CampoTexto` | `@/components/design-system` | Campo de texto com rótulo dentro da borda (`MolduraCampo`, reutilizada pelo select). Props nativas do `<input>` e `ref`; `ajuda`, `erro` (com `aria-invalid` e `role="alert"`) e `fim` (elemento no fim). Compatível com `register`. |
| `Logo` | `@/components/design-system` | Marca FI Group (SVG recortado, nome acessível "FI Group"). `fundo`: `claro` (preto) ou `escuro` (branco); `versao` força `preto`, `branco`, `colorido`, `azul` ou `negativo-azul`. As versões azuis estão em transição. `reduzido`: só as iniciais "fi" (`preto` em fundo claro, `branco` em escuro), com o mesmo nome acessível; usado na barra lateral recolhida. |
| `AppShell` | `@/components/layouts/app-shell` | Barra lateral (no celular, barra fina com a gaveta) e área de conteúdo de todas as páginas. Recebe `exibirDesignSystem` para montar o menu. |
| `BarraLateral` | `@/components/layouts/barra-lateral/barra-lateral` | Menu lateral escuro nos dois temas, expandido ou recolhido (`recolhida`, `aoAlternar`, `aoNavegar`, `nome`). Itens e grupos tipados em `barra-lateral/tipos.ts`; recolhida mostra dica com o nome e o grupo vira painel. |
| `GavetaNavegacao` | `@/components/layouts/barra-lateral/gaveta-navegacao` | Menu em gaveta (Dialog) para telas estreitas; fecha com Esc e ao navegar. |
| `useBarraRecolhida` | `@/components/layouts/barra-lateral/use-barra-recolhida` | Escolha expandida/recolhida, salva em `localStorage` (`fi-kpi:barra-recolhida`); valor inválido vale expandida. |
| `criarItensMenu` | `@/components/layouts/nav-config` | Itens do menu real (Dashboard e, fora de produção, Design system). Novas telas entram aqui, com ícone ainda não usado. |
| `TituloPagina` | `@/components/layouts/titulo-pagina` | Título da aba, `Página \| FI KPI`. Obrigatório em toda rota. |
| `ErroRota` | `@/components/errors/erro-rota` | Tela de erro inesperado do router. |
