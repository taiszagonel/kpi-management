# Design system

O design system fica em `src/styles/` (tokens) e `src/components/design-system/` (componentes base). A página `/design-system`, pública fora de produção, mostra tudo com os valores reais.

## Tokens

- **Cores** (`cores-claro.css`, `cores-escuro.css`): `background`, `foreground`, `card`, `popover`, `muted`, `muted-foreground`, `border`, `input`, `primary`, `primary-foreground`, `secondary`, `accent`, `ring`, `destructive`, `sucesso`, `alerta`, `informacao`, `neutro`, `grafico-1` a `grafico-5`, `categoria-1` a `categoria-8` (uma cor por categoria nos gráficos, em `oklch`, com `categoria-N-foreground` para o ícone sobre ela; contraste ≥ 3:1 sobre `card` nos dois temas e checagem de daltonismo; a cor se repete acima de 8, com outro ícone), `grafico-barra` e `grafico-meta` (colunas, barras e marca da meta), `sidebar`, `sidebar-foreground`, `sidebar-muted-foreground`, `sidebar-accent` e `sidebar-border` (barra lateral, escura nos dois temas). Cores de marca em `marca.css` (amarelo `#efac14`, cinza-escuro `#374a66`, quase branco, lilás, preto e variações), gradientes (`bg-gradiente-amarelo`, `-amarelo-claro`, `-escuro`, `-lilas`, `-neutro`) e hover (`primary-hover`, `secondary-hover`, `destructive-hover`). Hexadecimais só em `marca.css`. `destructive`, `sucesso`, `alerta`, `informacao` e `neutro` são funcionais, fora da marca. Texto sobre `primary` usa `primary-foreground` (o amarelo não serve como cor de texto sobre fundo claro).
- **Fonte:** Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`, pesos de 200 a 800), escolhida pela referência `design-refs/components/sidebar.png` (parece Gilroy, comercial); para trocar, altere o pacote, os imports de `index.css` e `--font-sans` em `tema.css`. Valores numéricos de tabelas e totalizadores usam `tabular-nums`. Nenhum componente fixa a família: todos herdam `--font-sans`.
- **Logo:** componente `Logo` de `@/components/design-system`; as versões azuis estão em transição; a barra lateral usa o logo branco, e o `reduzido` ("fi") quando recolhida.
- **Escala tipográfica:** estilos nomeados, `text-titulo-destaque` (3,75 rem, só no `CabecalhoPagina`), `text-titulo-pagina`, `text-titulo-secao`, `text-titulo-cartao`, `text-corpo`, `text-rotulo`, `text-nota`, `text-legenda`. Estilo novo entra também em `src/lib/utils.ts`, senão o `cn` o descarta.
- **Raios:** `rounded-etiqueta`, `rounded-controle`, `rounded-cartao`, `rounded-painel`.
- **Sombras:** `shadow-cartao` (com borda) e `shadow-elevada` (só flutuantes).
- **Alturas de controle:** `h-controle-pequeno`, `h-controle-medio`, `h-controle-grande`.
- **Foco:** um utilitário único de anel de foco, `foco-anel`.
- **Movimento:** curva padrão e durações (`--duracao-curta|media|longa`).

## Regras

- **Cores:** use só os utilitários dos tokens (`bg-card`, `text-muted-foreground`…). Não use hexadecimais, `rgb()` nem paletas do Tailwind (`bg-gray-100`, `text-red-500`).
- **Tipografia:** use os estilos nomeados da escala do design system, sem tamanhos em `px` avulsos.
- **Componentes:** antes de montar um botão, campo, cartão ou outro elemento base, use o componente de `@/components/design-system`. Se faltar uma variante, estenda o componente em vez de duplicar o estilo na tela.
- **Botão só de ícone:** exige um rótulo que dê o nome acessível e, na interface, a `Dica` (tooltip) com o mesmo nome.
- **Cursor:** todo `button` habilitado mostra `cursor-pointer` (regra base em `index.css`); o desabilitado não.
- **Tabelas:** cabeçalhos de coluna em negrito e sem ordenação. Labels de campo em peso 600.
- **Ícones:** só de `@/components/icons` (ver [icons.md](icons.md)).
- **Tema:** claro e escuro vêm das variáveis `:root` e `.dark`. Todo token novo existe nos dois temas.
- **Novo token ou componente:** atualize a página `/design-system` e o [registro de componentes](../../src/components/REGISTRY.md).
- **`cn`:** use `cn` de `@/lib/utils`. Se o CLI do shadcn gerar outro import de `cn`, troque-o por `@/lib/utils` (única edição permitida em `ui/`).
- **Movimento:** respeite `prefers-reduced-motion` em transições e animações.
- **Referência visual:** imagens de referência ficam em `.context/design-refs/`; abra a referência pertinente antes de implementar o visual de um componente ou tela e compare o resultado com ela.
