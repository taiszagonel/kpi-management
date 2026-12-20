import { expect, test } from '@playwright/test'

for (const largura of [375, 1280]) {
  test(`CA-08: o dashboard não rola na horizontal em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 2, name: 'Realizado / meta' })).toBeVisible()

    const rolagem = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)

    expect(rolagem).toBeLessThanOrEqual(0)
  })
}
