import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Tabela } from './tabela'
import type { ColunaTabela } from './tipos'

type Campanha = { id: string; nome: string; gasto: number }

const LINHAS: Campanha[] = [
  { id: 'a', nome: 'Retargeting', gasto: 12460 },
  { id: 'b', nome: 'Verão', gasto: 8960 },
  { id: 'c', nome: 'Creators', gasto: 6540 },
]
const COLUNAS: ColunaTabela<Campanha>[] = [
  { id: 'nome', cabecalho: 'Campanha', celula: (l) => l.nome },
  { id: 'gasto', cabecalho: 'Gasto', celula: (l) => `R$ ${l.gasto}` },
  { id: 'livre', cabecalho: 'Livre', celula: () => '—' },
]

function renderizar(linhas = LINHAS, detalhe = true) {
  return render(
    <Tabela legenda="Campanhas" colunas={COLUNAS} linhas={linhas} chaveLinha={(l) => l.id}
      detalhe={detalhe ? (l) => <p>Insight de {l.nome}</p> : undefined} mensagemVazia="Nenhuma campanha." />,
  )
}

it('CA-06: os cabeçalhos das colunas não oferecem ordenação', () => {
  renderizar()

  const cabecalhos = screen.getAllByRole('columnheader')
  cabecalhos.forEach((cabecalho) => {
    expect(within(cabecalho).queryByRole('button')).not.toBeInTheDocument()
    expect(cabecalho).not.toHaveAttribute('aria-sort')
  })
  expect(screen.getAllByRole('row').slice(1).map((l) => within(l).getAllByRole('cell')[1]?.textContent)).toEqual(['Retargeting', 'Verão', 'Creators'])
})

it('CA-04.02: expande a linha por teclado', async () => {
  renderizar()
  const botao = screen.getAllByRole('button', { name: /Expandir/ })[0]!
  expect(botao).toHaveAttribute('aria-expanded', 'false')

  botao.focus()
  await userEvent.keyboard('{Enter}')

  expect(botao).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByText('Insight de Retargeting')).toBeInTheDocument()
  await userEvent.keyboard('{Enter}')
  expect(screen.queryByText('Insight de Retargeting')).not.toBeInTheDocument()
})

it('CA-04.02: não oferece expansão sem detalhe', () => {
  renderizar(LINHAS, false)

  expect(screen.queryByRole('button', { name: /Expandir/ })).not.toBeInTheDocument()
})

it('CA-04.04: mostra mensagem sem linhas', () => {
  renderizar([])

  expect(screen.getByText('Nenhuma campanha.')).toBeInTheDocument()
})
