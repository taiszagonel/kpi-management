import { expect, test } from '@playwright/test'

test('CA-10: cria uma unidade e a usa em um novo KPI', async ({ page }) => {
  await page.goto('/cadastros/unidades')
  await page.getByRole('button', { name: 'Novo cadastro' }).click()
  await page.getByRole('textbox', { name: 'Nome' }).fill('toneladas')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('cell', { name: 'toneladas', exact: true })).toBeVisible()

  const linkKpis = page.getByRole('link', { name: 'KPIs' })
  if (!(await linkKpis.isVisible())) await page.getByRole('button', { name: 'Cadastros' }).click()
  await linkKpis.click()
  await page.getByRole('button', { name: 'Novo cadastro' }).click()
  const gaveta = page.getByRole('dialog', { name: 'Novo KPI' })
  const escolher = async (rotulo: string, opcao: string) => {
    await gaveta.getByRole('combobox', { name: rotulo }).click()
    await page.getByRole('option', { name: opcao }).click()
  }
  await gaveta.getByRole('textbox', { name: 'Código' }).fill('P-01')
  await gaveta.getByRole('textbox', { name: 'Nome' }).fill('Volume produzido')
  await gaveta.getByRole('textbox', { name: 'Descrição' }).fill('Toneladas produzidas no mês')
  await gaveta.getByRole('textbox', { name: 'Objetivo estratégico' }).fill('Elevar a produtividade')
  await escolher('Categoria', 'Eficiência')
  await escolher('Unidade de medida', 'toneladas')
  await escolher('Polaridade', 'Quanto mais, melhor')
  await escolher('Método de consolidação', 'Soma')
  await escolher('Periodicidade', 'Mensal')
  await gaveta.getByRole('spinbutton', { name: 'Meta' }).fill('500')
  await gaveta.getByRole('textbox', { name: 'Responsável pela apuração' }).fill('Dora Reis')
  await gaveta.getByLabel('Início da vigência').fill('2026-02-01')
  await gaveta.getByRole('button', { name: 'Salvar' }).click()

  await expect(gaveta).toBeHidden()
  await expect(page.getByRole('row', { name: /P-01.*Volume produzido.*Dora Reis.*Ativo/ })).toBeVisible()
})
