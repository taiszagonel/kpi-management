import { afterEach, expect, it, vi } from 'vitest'
import { lerCor, lerTokens } from './tokens'

function simularCanvas(pixel: number[]) {
  const contexto = { fillStyle: '', fillRect: vi.fn(), getImageData: () => ({ data: pixel }) }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(contexto as never)
  return contexto
}

afterEach(() => vi.restoreAllMocks())

it('DS-03: converte a cor lida do CSS para hexadecimal', () => {
  const contexto = simularCanvas([239, 172, 20, 255])

  expect(lerCor('oklch(0.8 0.15 80)')).toBe('#efac14')
  expect(contexto.fillStyle).toBe('oklch(0.8 0.15 80)')
})

it('DS-03: devolve vazio quando o navegador não oferece canvas', () => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

  expect(lerCor('#fff')).toBe('')
})

it('DS-03: lê o valor computado de cada token no elemento', () => {
  simularCanvas([55, 74, 102, 255])
  const elemento = document.createElement('div')
  elemento.style.setProperty('--foreground', '#374a66')

  expect(lerTokens(elemento, ['foreground'])).toEqual({ foreground: '#374a66' })
})
