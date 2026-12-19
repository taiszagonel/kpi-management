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
