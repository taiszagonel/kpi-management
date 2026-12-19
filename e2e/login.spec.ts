import { expect, test } from '@playwright/test'

test('CA-03: "Entrar" não navega nem recarrega a página', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Usuário').fill('maria')
  await page.getByLabel('Senha', { exact: true }).fill('segredo')

  await page.getByRole('button', { name: 'Entrar' }).click()

  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByLabel('Usuário')).toHaveValue('maria')
})

test('CA-04: marca ao lado do formulário no computador e empilhados no celular', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/login')
  const marca = page.getByRole('region', { name: 'Marca' })
  const formulario = page.getByRole('heading', { name: 'Acesse sua conta' })
  const [caixaMarca, caixaFormulario] = [await marca.boundingBox(), await formulario.boundingBox()]
  expect(caixaMarca!.x + caixaMarca!.width).toBeLessThanOrEqual(caixaFormulario!.x)

  await page.setViewportSize({ width: 375, height: 812 })
  const [marcaCelular, formularioCelular] = [await marca.boundingBox(), await formulario.boundingBox()]
  expect(marcaCelular!.y + marcaCelular!.height).toBeLessThanOrEqual(formularioCelular!.y)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
})

test('CA-05: o pingo só aparece depois de cair e, com movimento reduzido, a logo já vem completa', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByTestId('pingo')).toHaveCSS('opacity', '0')
  await expect(page.getByTestId('pingo')).toHaveCSS('opacity', '1', { timeout: 5000 })

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(page.getByTestId('pingo')).toHaveCSS('opacity', '1')
  await expect(page.getByRole('img', { name: 'FI Group' })).toBeVisible()
})
