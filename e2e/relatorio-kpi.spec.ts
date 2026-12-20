import { expect, test } from '@playwright/test'

const RELATORIO = '/kpis/kpi-1'

test('CA-06: o ajuste aparece no dashboard', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Receita líquida/ }).click()
  await page.getByRole('textbox', { name: 'Realizado do mês' }).fill('1200000')
  await page.getByRole('button', { name: 'Registrar ajuste' }).click()
  await expect(page.getByRole('heading', { name: 'Histórico de ajustes' })).toBeVisible()

  await page.getByRole('link', { name: 'Dashboard' }).click()

  await expect(page.getByRole('link', { name: /Receita líquida/ })).toContainText('100%')
})

test('CA-08: a impressão oculta menu e controles', async ({ page }) => {
  await page.goto(RELATORIO)
  await expect(page.getByRole('heading', { level: 1, name: 'Receita líquida' })).toBeVisible()

  await page.emulateMedia({ media: 'print' })

  await expect(page.getByRole('complementary')).toBeHidden()
  await expect(page.getByTestId('marca-dagua')).toBeHidden()
  await expect(page.getByRole('button', { name: 'Exportar PDF' })).toBeHidden()
  await expect(page.getByRole('textbox', { name: 'Realizado do mês' })).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Realizado', exact: true })).toBeVisible()
})

for (const largura of [375, 1280]) {
  test(`CA-10: não rola na horizontal em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await page.goto(RELATORIO)
    await expect(page.getByRole('heading', { name: 'Ficha do KPI' })).toBeVisible()

    const rolagem = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)

    expect(rolagem).toBeLessThanOrEqual(0)
  })
}
