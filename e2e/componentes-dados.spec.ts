import { expect, test } from '@playwright/test'

const LARGURAS = [
  { largura: 1280, mesmaLinha: true },
  { largura: 375, mesmaLinha: false },
]

for (const { largura, mesmaLinha } of LARGURAS) {
  test(`CA-02.03: reorganiza os totalizadores em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await page.goto('/design-system')

    const itens = page.locator('[data-demo="fora-do-cartao"] li')
    await expect(itens).toHaveCount(5)
    const topos = await itens.evaluateAll((lis) => lis.map((li) => Math.round(li.getBoundingClientRect().top)))

    expect(new Set(topos).size === 1).toBe(mesmaLinha)
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(sobra).toBeLessThanOrEqual(0)
  })
}
