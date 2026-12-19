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
