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

test('CA-06: exportar PDF baixa o arquivo do dashboard', async ({ page }) => {
  await page.goto('/')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Exportar PDF' }).click()
  expect((await download).suggestedFilename()).toMatch(/^dashboard-\d{4}-\d{2}-\d{2}\.pdf$/)
})
