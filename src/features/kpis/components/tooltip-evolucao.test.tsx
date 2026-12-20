import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TooltipEvolucao } from './tooltip-evolucao'

const pontos = [{ rotulo: '11/2026', realizado: 2 }, { rotulo: '12/2026', realizado: 5 }]
const formatar = (valor: number) => `${valor} un.`
const base = { pontos, meta: 4, menorMelhor: false, formatarValor: formatar, formatarExato: formatar, active: true }

describe('TooltipEvolucao', () => {
  it('D-41: mostra o período, o realizado, a meta, o atingimento e a situação', () => {
    render(<TooltipEvolucao {...base} label="12/2026" />)

    ;['12/2026', '5 un.', 'Meta 4 un. · 125% da meta', 'Na meta'].forEach((texto) => expect(screen.getByText(texto)).toBeVisible())
  })

  it('D-41: com meta zero, não mostra o atingimento', () => {
    render(<TooltipEvolucao {...base} meta={0} label="12/2026" />)

    expect(screen.getByText('Meta 0 un.')).toBeVisible()
  })

  it('D-41: fora da meta, indica abaixo (ou acima, em "Quanto menos, melhor")', () => {
    const { rerender } = render(<TooltipEvolucao {...base} label="11/2026" />)
    expect(screen.getByText('Abaixo da meta')).toBeVisible()

    rerender(<TooltipEvolucao {...base} menorMelhor label="12/2026" />)
    expect(screen.getByText('Acima da meta')).toBeVisible()
  })

  it('D-41: sem foco no gráfico, não mostra nada', () => {
    const { container } = render(<TooltipEvolucao {...base} active={false} label="12/2026" />)

    expect(container).toBeEmptyDOMElement()
  })
})
