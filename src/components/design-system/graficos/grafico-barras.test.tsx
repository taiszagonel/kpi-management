import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { GraficoBarras } from './grafico-barras'

const ITENS = [
  { id: 'meta', nome: 'Meta', valor: 230 },
  { id: 'tiktok', nome: 'TikTok', valor: 430, destaque: true, rotuloDestaque: '+24,3%' },
]

function renderizar(itens = ITENS) {
  return render(
    <GraficoBarras titulo="Gasto por canal" medida="Gasto" itens={itens}
      formatarValor={(valor) => `R$ ${valor}`} mensagemVazia="Sem canais no período." />,
  )
}

it('CA-03.03: oferece os dados em tabela', () => {
  renderizar()

  expect(screen.getByRole('table', { name: 'Gasto por canal' })).toBeInTheDocument()
  expect(screen.getByRole('row', { name: 'TikTok R$ 430 (+24,3%)' })).toBeInTheDocument()
  expect(screen.getByRole('row', { name: 'Meta R$ 230' })).toBeInTheDocument()
})

it('CA-03.04: mostra mensagem sem dados', () => {
  const { container } = renderizar([])

  expect(screen.getByText('Sem canais no período.')).toBeInTheDocument()
  expect(screen.queryByRole('table')).not.toBeInTheDocument()
  expect(container.querySelector('.recharts-responsive-container')).toBeNull()
})
