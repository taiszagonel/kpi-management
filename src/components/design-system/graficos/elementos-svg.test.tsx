import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { formatarNoTooltip } from './estilo-grafico'
import { GraficoArea } from './grafico-area'
import { Gradientes } from './gradientes-area'
import { Hachura } from './hachura'
import { RotuloDestaque } from './rotulo-destaque'
import { TickCategoria } from './tick-categoria'
import type { ItemBarra } from './tipos'

const ITENS: ItemBarra[] = [
  { id: 'a', nome: 'Meta', valor: 1, icone: <i data-testid="icone" /> },
  { id: 'b', nome: 'TikTok', valor: 2, destaque: true, rotuloDestaque: '+24,3%' },
]

it('mostra o rótulo só na barra destacada', () => {
  const { container } = render(
    <svg>
      <RotuloDestaque itens={ITENS} index={0} />
      <RotuloDestaque itens={ITENS} index={1} x={10} y={50} width={200} />
    </svg>,
  )

  expect(container.querySelectorAll('text')).toHaveLength(1)
  expect(screen.getByText('+24,3%')).toBeInTheDocument()
})

it('usa o ícone da categoria ou, sem ele, o nome', () => {
  render(
    <svg>
      <TickCategoria itens={ITENS} payload={{ index: 0 }} />
      <TickCategoria itens={ITENS} payload={{ index: 1 }} />
    </svg>,
  )

  expect(screen.getByTestId('icone')).toBeInTheDocument()
  expect(screen.getByText('TikTok')).toBeInTheDocument()
})

it('define a hachura e os gradientes com os ids recebidos', () => {
  const { container } = render(
    <svg>
      <Hachura id="h1" cor="red" />
      <Gradientes prefixo="g" series={[{ id: 's', nome: 'S', valores: [1] }]} />
    </svg>,
  )

  expect(container.querySelector('pattern#h1')).not.toBeNull()
  expect(container.querySelector('linearGradient#gs')).not.toBeNull()
})

it('formata só números no tooltip', () => {
  const formatar = formatarNoTooltip((valor) => `R$ ${valor}`)

  expect(formatar(5)).toBe('R$ 5')
  expect(formatar('texto')).toBe('texto')
})

it('volta a mostrar a série ao marcá-la de novo', async () => {
  render(
    <GraficoArea titulo="T" categorias={['a']} series={[{ id: 's', nome: 'Pago', valores: [1] }]}
      formatarValor={String} mensagemVazia="vazio" />,
  )
  const caixa = screen.getByRole('checkbox', { name: 'Pago' })

  await userEvent.click(caixa)
  await userEvent.click(caixa)

  expect(screen.getByRole('columnheader', { name: 'Pago' })).toBeInTheDocument()
})
