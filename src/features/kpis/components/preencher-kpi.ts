import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

export const abrirNovoKpi = () => userEvent.click(screen.getByRole('button', { name: 'Novo cadastro' }))
export const gavetaKpi = () => screen.findByRole('dialog', { name: 'Novo KPI' })
export const salvarKpi = () => userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

export async function escolher(rotulo: string, opcao: string) {
  await userEvent.click(screen.getByRole('combobox', { name: rotulo }))
  await userEvent.click(await screen.findByRole('option', { name: opcao }))
}

export async function preencherKpi(codigo: string) {
  await userEvent.type(screen.getByRole('textbox', { name: 'Código' }), codigo)
  await userEvent.type(screen.getByRole('textbox', { name: 'Nome' }), 'Lucro operacional')
  await userEvent.type(screen.getByRole('textbox', { name: 'Descrição' }), 'Lucro antes dos impostos')
  await userEvent.type(screen.getByRole('textbox', { name: 'Objetivo estratégico' }), 'Crescer com rentabilidade')
  await escolher('Categoria', 'Resultado')
  await escolher('Unidade de medida', 'R$')
  await escolher('Polaridade', 'Quanto mais, melhor')
  await escolher('Método de consolidação', 'Soma')
  await escolher('Periodicidade', 'Mensal')
  await userEvent.type(screen.getByRole('spinbutton', { name: 'Meta' }), '12.5')
  await userEvent.type(screen.getByRole('textbox', { name: 'Responsável pela apuração' }), 'Carlos Lima')
  await userEvent.type(screen.getByLabelText('Início da vigência'), '2026-01-01')
}
