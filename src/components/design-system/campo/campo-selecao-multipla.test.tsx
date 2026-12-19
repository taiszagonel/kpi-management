import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'
import { CampoSelecaoMultipla } from '@/components/design-system'

const opcoes = [
  { valor: 'a', rotulo: 'Alfa' },
  { valor: 'b', rotulo: 'Beta' },
]

function Exemplo({ erro }: { erro?: string }) {
  const [valor, definirValor] = useState<string[]>([])
  return <CampoSelecaoMultipla rotulo="Relacionados" opcoes={opcoes} valor={valor} aoMudar={definirValor} orientacao="Selecione" erro={erro} />
}

it('CA-08: mostra a orientação sem seleção', () => {
  render(<Exemplo />)

  expect(screen.getByRole('button', { name: 'Relacionados' })).toHaveTextContent('Selecione')
})

it('CA-08: escolhe várias opções e as mostra como etiquetas', async () => {
  render(<Exemplo />)

  await userEvent.click(screen.getByRole('button', { name: 'Relacionados' }))
  await userEvent.click(within(await screen.findByRole('dialog')).getByRole('checkbox', { name: 'Alfa' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Beta' }))

  expect(screen.getByRole('checkbox', { name: 'Alfa' })).toBeChecked()
  expect(screen.getByRole('button', { name: 'Remover Alfa' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Remover Beta' })).toBeVisible()
})

it('CA-08: remove uma opção pela etiqueta e desmarca ao clicar de novo', async () => {
  render(<Exemplo />)
  await userEvent.click(screen.getByRole('button', { name: 'Relacionados' }))
  await userEvent.click(await screen.findByRole('checkbox', { name: 'Alfa' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Alfa' }))

  expect(screen.queryByRole('button', { name: 'Remover Alfa' })).not.toBeInTheDocument()

  await userEvent.click(screen.getByRole('checkbox', { name: 'Beta' }))
  await userEvent.click(screen.getByRole('button', { name: 'Remover Beta' }))

  expect(screen.queryByRole('button', { name: 'Remover Beta' })).not.toBeInTheDocument()
})

it('CA-08: mostra o erro e informa quando não há opções', async () => {
  render(<CampoSelecaoMultipla rotulo="Relacionados" opcoes={[]} valor={[]} erro="Escolha ao menos um" />)

  expect(screen.getByRole('alert')).toHaveTextContent('Escolha ao menos um')
  await userEvent.click(screen.getByRole('button', { name: 'Relacionados' }))
  expect(await screen.findByText('Nenhuma opção disponível.')).toBeVisible()
})
