import { expect, test } from '@playwright/test'

test('CA-01.03: destaca a moldura no foco', async ({ page }) => {
  await page.goto('/design-system')
  const campo = page.getByRole('textbox', { name: 'Nome do indicador' })
  const moldura = campo.locator('xpath=ancestor::div[contains(@class,"rounded-painel")][1]')
  const antes = await moldura.evaluate((el) => getComputedStyle(el).boxShadow)

  await campo.focus()

  const depois = await moldura.evaluate((el) => getComputedStyle(el).boxShadow)
  expect(antes).toBe('none')
  expect(depois).not.toBe('none')
})

test('CA-04.01: a lista do select tem altura máxima e rola até a última opção', async ({ page }) => {
  await page.goto('/kpis/kpi-1')
  await page.getByRole('combobox', { name: 'Competência' }).click()
  const lista = page.locator('[data-slot="select-content"]')
  const opcoes = page.getByRole('option')
  await expect(opcoes).toHaveCount(24)

  const altura = (await lista.boundingBox())!.height
  expect(altura).toBeLessThanOrEqual(240)

  const ultima = (await opcoes.last().innerText()).trim()
  await opcoes.last().scrollIntoViewIfNeeded()
  await opcoes.last().click()
  await expect(page.getByRole('combobox', { name: 'Competência' })).toHaveText(ultima)
})

test('CA-04.02: a lista do select cabe em janela baixa', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 400 })
  await page.goto('/kpis/kpi-1')
  await page.getByRole('combobox', { name: 'Competência' }).click()

  const caixa = (await page.locator('[data-slot="select-content"]').boundingBox())!
  expect(caixa.y).toBeGreaterThanOrEqual(0)
  expect(caixa.y + caixa.height).toBeLessThanOrEqual(400)
})
