import { expect, test } from '@playwright/test'

test('abre a página inicial', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('Dashboard | FI KPI')
  await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
})
