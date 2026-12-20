import { expect, test } from '@playwright/test'

test('CA-05: os nomes das colunas ficam em negrito', async ({ page }) => {
  await page.goto('/kpis')
  await expect(page.getByRole('columnheader').first()).toBeVisible()
  const pesos = await page.getByRole('columnheader').evaluateAll((ths) => ths.map((th) => getComputedStyle(th).fontWeight))

  expect(pesos.length).toBeGreaterThan(1)
  pesos.forEach((peso) => expect(peso).toBe('700'))
})

test('CA-07: as labels dos campos têm peso 600', async ({ page }) => {
  await page.goto('/design-system')
  const labels = page.locator('#campos label')

  expect(await labels.first().evaluate((el) => getComputedStyle(el).fontWeight)).toBe('600')
})

test('CA-08: botões habilitados mostram cursor de clique; desabilitados, não', async ({ page }) => {
  await page.goto('/design-system')
  const botoes = page.locator('#botoes')

  expect(await botoes.getByRole('button', { name: 'Primário médio' }).evaluate((el) => getComputedStyle(el).cursor)).toBe('pointer')
  expect(await botoes.getByRole('button', { name: 'Primário desabilitado' }).evaluate((el) => getComputedStyle(el).cursor)).toBe('not-allowed')
})
