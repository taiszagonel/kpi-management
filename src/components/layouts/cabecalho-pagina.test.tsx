import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { CabecalhoPagina } from './cabecalho-pagina'

it('CA-02: mostra a seção, o título e a descrição', () => {
  render(<CabecalhoPagina secao="Cadastros" titulo="KPIs" descricao="Indicadores acompanhados pela empresa." />)

  const titulo = screen.getByRole('heading', { level: 1, name: 'KPIs' })
  expect(titulo.closest('header')).toHaveTextContent('Cadastros')
  expect(screen.getByText('Indicadores acompanhados pela empresa.')).toBeVisible()
})

it('CA-04: mostra as ações ao lado do texto, quando informadas', () => {
  render(<CabecalhoPagina secao="Cadastros" titulo="KPIs" descricao="Indicadores." acoes={<button>Novo cadastro</button>} />)

  expect(screen.getByRole('heading', { level: 1 }).closest('header')).toContainElement(screen.getByRole('button', { name: 'Novo cadastro' }))
})

it('CA-02: usa o nível de título pedido, para não repetir o h1 da página', () => {
  render(<CabecalhoPagina secao="Cadastros" titulo="KPIs" descricao="Indicadores." nivelTitulo={3} />)

  expect(screen.getByRole('heading', { level: 3, name: 'KPIs' })).toBeVisible()
  expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
})
