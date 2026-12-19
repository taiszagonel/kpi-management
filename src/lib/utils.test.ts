import { expect, it } from 'vitest'
import { cn } from './utils'

it('resolve conflitos e preserva os estilos nomeados junto da cor', () => {
  expect(cn('p-2', 'p-4')).toBe('p-4')
  expect(cn('text-titulo-pagina', 'text-muted-foreground')).toBe('text-titulo-pagina text-muted-foreground')
  expect(cn('text-corpo', 'text-nota')).toBe('text-nota')
  expect(cn('text-titulo-destaque', 'text-sidebar-foreground')).toBe('text-titulo-destaque text-sidebar-foreground')
})
