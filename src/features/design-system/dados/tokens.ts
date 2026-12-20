export type GrupoToken = 'marca' | 'derivado' | 'funcional'

export const ROTULO_GRUPO: Record<GrupoToken, string> = {
  marca: 'Marca',
  derivado: 'Derivado',
  funcional: 'Funcional, fora da marca',
}

const GRUPOS: Record<GrupoToken, string[]> = {
  marca: [
    'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground', 'primary',
    'primary-foreground', 'secondary', 'secondary-foreground', 'accent-foreground', 'muted', 'ring',
  ],
  derivado: [
    'muted-foreground', 'accent', 'border', 'input', 'primary-hover', 'secondary-hover',
    'grafico-1', 'grafico-2', 'grafico-3', 'grafico-4', 'grafico-5',
    'categoria-1', 'categoria-2', 'categoria-3', 'categoria-4', 'categoria-5', 'categoria-6', 'categoria-7', 'categoria-8',
    'categoria-1-foreground', 'categoria-2-foreground', 'categoria-3-foreground', 'categoria-4-foreground',
    'categoria-5-foreground', 'categoria-6-foreground', 'categoria-7-foreground', 'categoria-8-foreground',
    'grafico-barra', 'grafico-meta',
    'linha-destacada',
    'sidebar', 'sidebar-foreground', 'sidebar-muted-foreground', 'sidebar-accent', 'sidebar-border',
  ],
  funcional: [
    'destructive', 'destructive-foreground', 'destructive-hover', 'sucesso', 'alerta', 'informacao', 'neutro',
  ],
}

export const TOKENS = Object.entries(GRUPOS).flatMap(([grupo, nomes]) =>
  nomes.map((nome) => ({ nome, grupo: grupo as GrupoToken })),
)

export const NOMES_TOKENS = TOKENS.map(({ nome }) => nome)
