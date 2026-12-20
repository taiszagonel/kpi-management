export type ParContraste = { texto: string; fundo: string; minimo: number }

const TEXTO = 4.5
const NAO_TEXTO = 3

function pares(minimo: number, fundo: string, textos: string[]): ParContraste[] {
  return textos.map((texto) => ({ texto, fundo, minimo }))
}

export const PARES_CONTRASTE: ParContraste[] = [
  ...pares(TEXTO, 'background', ['foreground', 'muted-foreground', 'destructive', 'sucesso', 'alerta', 'informacao', 'neutro']),
  ...pares(TEXTO, 'card', ['card-foreground', 'destructive', 'sucesso', 'alerta', 'informacao', 'neutro']),
  ...pares(TEXTO, 'popover', ['popover-foreground']),
  ...pares(TEXTO, 'primary', ['primary-foreground']),
  ...pares(TEXTO, 'primary-hover', ['primary-foreground']),
  ...pares(TEXTO, 'secondary', ['secondary-foreground']),
  ...pares(TEXTO, 'secondary-hover', ['secondary-foreground']),
  ...pares(TEXTO, 'accent', ['accent-foreground']),
  ...pares(TEXTO, 'muted', ['muted-foreground']),
  ...pares(TEXTO, 'linha-destacada', ['foreground']),
  ...pares(TEXTO, 'destructive', ['destructive-foreground']),
  ...pares(TEXTO, 'destructive-hover', ['destructive-foreground']),
  ...pares(TEXTO, 'sidebar', ['sidebar-foreground', 'sidebar-muted-foreground']),
  ...pares(TEXTO, 'sidebar-accent', ['sidebar-foreground', 'sidebar-muted-foreground']),
  ...pares(NAO_TEXTO, 'background', ['ring', 'input']),
  ...pares(NAO_TEXTO, 'card', ['ring', 'input', 'grafico-1', 'grafico-2', 'grafico-3', 'grafico-4', 'grafico-5',
    'grafico-barra', 'grafico-meta', ...Array.from({ length: 8 }, (_, i) => `categoria-${i + 1}`)]),
  ...Array.from({ length: 8 }, (_, i) => pares(NAO_TEXTO, `categoria-${i + 1}`, [`categoria-${i + 1}-foreground`])).flat(),
]
