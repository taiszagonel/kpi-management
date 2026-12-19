import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { GraficoArea } from './grafico-area'

const CATEGORIAS = ['1 dez', '15 dez', '31 dez']
const SERIES = [
  { id: 'pago', nome: 'Pago', valores: [120, 90, 150] },
  { id: 'organico', nome: 'Orgânico', valores: [40, 70, 30] },
]
const formatarValor = (valor: number) => `${valor} visitas`

function renderizar(series = SERIES, categorias = CATEGORIAS) {
  return render(
    <GraficoArea titulo="Tendência de tráfego" categorias={categorias} series={series}
      formatarValor={formatarValor} mensagemVazia="Sem dados no período." />,
  )
}

it('CA-03.01: remove a série desmarcada', async () => {
  renderizar()
  expect(screen.getByRole('columnheader', { name: 'Orgânico' })).toBeInTheDocument()

  await userEvent.click(screen.getByRole('checkbox', { name: 'Orgânico' }))

  expect(screen.queryByRole('columnheader', { name: 'Orgânico' })).not.toBeInTheDocument()
  expect(screen.getByRole('columnheader', { name: 'Pago' })).toBeInTheDocument()
  expect(screen.getByRole('checkbox', { name: 'Orgânico' })).not.toBeChecked()
})

it('CA-03.04: mostra mensagem sem dados', () => {
  const { container } = renderizar([], [])

  expect(screen.getByText('Sem dados no período.')).toBeInTheDocument()
  expect(screen.queryByRole('table')).not.toBeInTheDocument()
  expect(container.querySelector('.recharts-responsive-container')).toBeNull()
})

it('exibe os valores formatados na tabela equivalente', () => {
  renderizar()

  expect(screen.getByRole('cell', { name: '150 visitas' })).toBeInTheDocument()
})
