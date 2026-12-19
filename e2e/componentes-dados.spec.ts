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

test('CA-03.01: apaga a área da série desmarcada', async ({ page }) => {
  await page.goto('/design-system')
  const grafico = page.locator('[data-demo="grafico-area"]')
  await expect(grafico.locator('.recharts-area')).toHaveCount(2)

  await grafico.getByRole('checkbox', { name: 'Orgânico' }).uncheck()

  await expect(grafico.locator('.recharts-area')).toHaveCount(1)
})

test('CA-03.02: mostra o valor formatado no tooltip', async ({ page }) => {
  await page.goto('/design-system')
  const area = page.locator('[data-demo="grafico-area"] .recharts-wrapper')
  await area.scrollIntoViewIfNeeded()
  const caixa = await area.boundingBox()
  await page.mouse.move((caixa?.x ?? 0) + (caixa?.width ?? 0) / 2, (caixa?.y ?? 0) + (caixa?.height ?? 0) / 2)
  await expect(page.locator('[data-demo="grafico-area"] .recharts-tooltip-wrapper')).toContainText('visitas')

  const barra = page.locator('[data-demo="grafico-barras"] .recharts-bar-rectangle path').nth(2)
  await barra.hover()
  await expect(page.locator('[data-demo="grafico-barras"] .recharts-tooltip-wrapper')).toContainText('R$')
})

test('CA-04.03: rola só a tabela em 375 px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/design-system')
  const regiao = page.locator('[data-demo="tabela"] [role="region"]')
  await regiao.scrollIntoViewIfNeeded()

  const { rolavel, folgaPagina } = await regiao.evaluate((el) => ({
    rolavel: el.scrollWidth > el.clientWidth,
    folgaPagina: document.documentElement.scrollWidth - window.innerWidth,
  }))

  expect(rolavel).toBe(true)
  expect(folgaPagina).toBeLessThanOrEqual(0)
})
