import { expect, test } from '@playwright/test'
import { SENHA_TESTE, USUARIO_TESTE } from '../src/testing/credenciais-teste'

test.use({ storageState: { cookies: [], origins: [] } })

test('CA-01 a CA-05: sem sessão vai ao login, entra, volta ao endereço pedido, mantém a sessão e sai', async ({ page }) => {
  await page.goto('/kpis')
  await expect(page).toHaveURL(/\/login\?destino=%2Fkpis$/)

  await page.getByLabel('Usuário').fill(USUARIO_TESTE)
  await page.getByLabel('Senha', { exact: true }).fill('errada')
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByRole('alert')).toHaveText('Usuário ou senha inválidos.')

  await page.getByLabel('Senha', { exact: true }).fill(SENHA_TESTE)
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page).toHaveURL(/\/kpis$/)

  await page.reload()
  await expect(page).toHaveURL(/\/kpis$/)
  await page.getByRole('button', { name: 'Sair' }).click()
  await expect(page).toHaveURL(/\/login$/)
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
