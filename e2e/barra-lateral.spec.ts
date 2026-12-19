import { expect, test } from '@playwright/test'

const MENU = { name: 'Principal' }

test('CA-03.04: mantém a escolha ao recarregar', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Recolher menu' }).click()
  await expect(page.getByRole('button', { name: 'Expandir menu' })).toBeVisible()

  await page.reload()

  await expect(page.getByRole('button', { name: 'Expandir menu' })).toBeVisible()
  await expect(page.getByRole('navigation', MENU)).toHaveCSS('width', '72px')
})

test('CA-03.05: fecha a gaveta com Esc e ao navegar', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/')
  const abrir = page.getByRole('button', { name: 'Abrir menu' })

  await abrir.click()
  await expect(page.getByRole('dialog', { name: 'Menu de navegação' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(abrir).toBeFocused()

  await abrir.click()
  await page.getByRole('link', { name: 'Design system' }).click()
  await expect(page).toHaveURL(/\/design-system$/)
  await expect(page.getByRole('dialog')).toBeHidden()
})
