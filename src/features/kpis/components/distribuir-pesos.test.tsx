import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { colecaoKpis } from '../data/colecao-kpis'
import { DistribuirPesos } from './distribuir-pesos'

const pesoDe = (codigo: string) => screen.getByRole('spinbutton', { name: `Peso de ${codigo}` })
const definir = async (codigo: string, peso: string) => {
  await userEvent.clear(pesoDe(codigo))
  await userEvent.type(pesoDe(codigo), peso)
}
const salvar = () => screen.getByRole('button', { name: 'Salvar' })

describe('DistribuirPesos', () => {
  const aoFechar = vi.fn()

  beforeEach(() => {
    aoFechar.mockClear()
    colecaoKpis.reiniciar()
    colecaoKpis.atualizar('kpi-2', { status: 'Inativo' })
    colecaoKpis.atualizar('kpi-3', { meta: undefined })
    colecaoKpis.atualizar('kpi-1', { peso: 40 })
    render(<DistribuirPesos aberta aoFechar={aoFechar} />)
  })

  it('CA-02.05: mostra os KPIs ativos com meta, com seus pesos e o total', () => {
    expect(pesoDe('E-01')).toHaveValue(40)
    expect(screen.queryByRole('spinbutton', { name: 'Peso de E-02' })).not.toBeInTheDocument()
    expect(screen.queryByRole('spinbutton', { name: 'Peso de Q-01' })).not.toBeInTheDocument()
    expect(screen.getByText('Total: 95%')).toBeVisible()
  })

  it('CA-02.05: só habilita Salvar com o total em 100%', async () => {
    expect(salvar()).toBeDisabled()
    await definir('F-04', '20')
    expect(screen.getByText('Total: 100%')).toBeVisible()
    expect(salvar()).toBeEnabled()
    await definir('F-04', '25')
    expect(screen.getByText('Total: 105%')).toBeVisible()
    expect(salvar()).toBeDisabled()
  })

  it('CA-02.05: peso fora de 0 a 100 mostra o erro e bloqueia Salvar; vazio vale 0', async () => {
    await definir('F-04', '150')
    expect(screen.getByRole('alert')).toHaveTextContent('Peso deve estar entre 0 e 100')
    expect(salvar()).toBeDisabled()
    await userEvent.clear(pesoDe('F-04'))
    expect(screen.getByText('Total: 80%')).toBeVisible()
  })

  it('CA-02.05: cancelar descarta o que foi digitado', async () => {
    await definir('F-04', '20')
    await userEvent.keyboard('{Escape}')

    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-8')?.peso).toBe(15)
    expect(aoFechar).toHaveBeenCalled()
  })

  it('CA-02.05: grava os pesos ao salvar e fecha', async () => {
    await definir('F-04', '20')
    await userEvent.click(salvar())

    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-8')?.peso).toBe(20)
    expect(colecaoKpis.listar().find(({ id }) => id === 'kpi-1')?.peso).toBe(40)
    expect(aoFechar).toHaveBeenCalled()
  })
})
