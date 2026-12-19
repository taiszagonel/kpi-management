import { expect, test } from '@playwright/test'

const DETALHES = { name: 'Abrir detalhes do KPI' }

test('CA-03: devolve o foco ao botão que abriu', async ({ page }) => {
  await page.goto('/design-system')
  const abrir = page.getByRole('button', DETALHES)

  await abrir.click()
  await expect(page.getByRole('dialog', { name: 'Taxa de conversão' })).toBeVisible()
  await page.keyboard.press('Escape')

  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(abrir).toBeFocused()
})

test('CA-04: só o corpo rola; cabeçalho e rodapé seguem visíveis', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto('/design-system')
  await page.getByRole('button', DETALHES).click()
  const dialogo = page.getByRole('dialog')
  const caixa = await dialogo.boundingBox()

  await dialogo.getByText('Dez').scrollIntoViewIfNeeded()

  await expect(dialogo.getByRole('heading', { name: 'Taxa de conversão' })).toBeInViewport()
  await expect(dialogo.getByRole('button', { name: 'Fechar' }).last()).toBeInViewport()
  expect((caixa?.y ?? 0) + (caixa?.height ?? 0)).toBeLessThanOrEqual(500)
})

test('CA-05: ocupa a tela toda no celular e a largura do tamanho no computador', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/design-system')
  await page.getByRole('button', { name: 'Abrir formulário' }).click()
  const celular = await page.getByRole('dialog').boundingBox()
  expect(celular?.width).toBe(375)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.keyboard.press('Escape')

  await page.setViewportSize({ width: 1280, height: 800 })
  await page.getByRole('button', { name: 'Abrir formulário' }).click()
  expect((await page.getByRole('dialog').boundingBox())?.width).toBe(640)
})
