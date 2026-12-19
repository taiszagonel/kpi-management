import type { Formatador } from './tipos'

export const CLASSE_EIXOS =
  'text-legenda [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground ' +
  '[&_.recharts-cartesian-grid_line]:stroke-border'

export const ESTILO_TOOLTIP = {
  background: 'var(--popover)',
  color: 'var(--popover-foreground)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-controle)',
  boxShadow: 'var(--shadow-elevada)',
}

export function formatarNoTooltip(formatarValor: Formatador) {
  return (valor: unknown) => (typeof valor === 'number' ? formatarValor(valor) : String(valor))
}

export function limparId(id: string) {
  return id.replace(/:/g, '')
}
