import { render, screen } from '@testing-library/react'
import { cloneElement, type ReactElement } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GraficoTendencia } from './grafico-tendencia'

vi.mock('recharts', async (importarOriginal) => ({
  ...(await importarOriginal<typeof import('recharts')>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) => cloneElement(children, { width: 800, height: 288 }),
}))

const pontos = [{ rotulo: '10/2026', realizado: 2 }, { rotulo: '11/2026', realizado: 3 }, { rotulo: '12/2026', realizado: 5 }]
const formatar = (valor: number) => `${valor} un.`
const desenhar = (menorMelhor = false, dados = pontos) =>
  render(<GraficoTendencia pontos={dados} meta={4} menorMelhor={menorMelhor} formatarValor={formatar} formatarExato={formatar} />)

function geometria(container: HTMLElement) {
  const zona = container.querySelector('.recharts-reference-area-rect')
  const topo = Number(zona?.getAttribute('y'))
  return { topo, base: topo + Number(zona?.getAttribute('height')), linha: Number(container.querySelector('.recharts-reference-line-line')?.getAttribute('y1')) }
}

describe('GraficoTendencia', () => {
  beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })) })
  afterEach(() => { vi.unstubAllGlobals() })

  it('D-41: desenha a meta, a zona da meta e o valor do último período', () => {
    const { container } = desenhar()

    ;['Meta 4 un.', 'Zona da meta', '10/2026', '12/2026'].forEach((texto) => expect(screen.getByText(texto)).toBeInTheDocument())
    expect(container.querySelector('text.fill-background')).toHaveTextContent('5 un.')
  })

  it('D-41: com um só período, ainda desenha o ponto', () => {
    const { container } = desenhar(false, [pontos[2]])

    expect(container.querySelector('.recharts-line-dots circle')).not.toBeNull()
  })

  it('D-41: a zona da meta fica acima da linha da meta, ou abaixo em "Quanto menos, melhor"', () => {
    const maior = geometria(desenhar().container)
    expect(maior.base).toBeCloseTo(maior.linha, 0)
    expect(maior.topo).toBeLessThan(maior.linha)

    const menor = geometria(desenhar(true).container)
    expect(menor.topo).toBeCloseTo(menor.linha, 0)
    expect(menor.base).toBeGreaterThan(menor.linha)
  })
})
