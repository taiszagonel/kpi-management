import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { Gaveta } from '@/components/design-system'

const abrir = (aoMudarAberta = vi.fn()) => {
  render(
    <Gaveta aberta aoMudarAberta={aoMudarAberta} titulo="Detalhes do KPI" descricao="Resumo do indicador" rodape={<button>Salvar</button>}>
      Conteúdo da gaveta
    </Gaveta>,
  )
  return aoMudarAberta
}

it('CA-01: é um diálogo nomeado pelo título, com descrição, corpo e rodapé', () => {
  abrir()
  const dialogo = screen.getByRole('dialog', { name: 'Detalhes do KPI' })

  expect(dialogo).toHaveAccessibleDescription('Resumo do indicador')
  expect(dialogo).toHaveTextContent('Conteúdo da gaveta')
  expect(screen.getByRole('button', { name: 'Salvar' })).toBeInTheDocument()
})

it('CA-01: não renderiza nada quando fechada', () => {
  render(<Gaveta aberta={false} aoMudarAberta={vi.fn()} titulo="Detalhes">Conteúdo</Gaveta>)

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('CA-02: pede o fechamento com Esc, com o botão Fechar e com clique fora', async () => {
  const aoMudarAberta = abrir()

  const usuario = userEvent.setup({ pointerEventsCheck: 0 })

  await usuario.keyboard('{Escape}')
  await usuario.click(screen.getByRole('button', { name: 'Fechar' }))
  await usuario.click(document.body)

  expect(aoMudarAberta).toHaveBeenCalledTimes(3)
  expect(aoMudarAberta).toHaveBeenCalledWith(false)
})

it('CA-01: aceita ícone e tamanho grande, e dispensa descrição e rodapé', () => {
  render(<Gaveta aberta aoMudarAberta={vi.fn()} titulo="Filtros" icone={<svg data-testid="icone" />} tamanho="grande">Corpo</Gaveta>)
  const dialogo = screen.getByRole('dialog', { name: 'Filtros' })

  expect(dialogo).not.toHaveAttribute('aria-describedby')
  expect(screen.getByTestId('icone')).toBeInTheDocument()
  expect(dialogo.querySelector('footer')).toBeNull()
})
