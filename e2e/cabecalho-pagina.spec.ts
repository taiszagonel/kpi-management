import { expect, test } from '@playwright/test'

const LARGURA_MAXIMA_CONTEUDO = 1152
const CADASTROS = ['/cadastros/kpis', '/cadastros/unidades', '/cadastros/periodicidades']

for (const largura of [1280, 1920]) {
  test(`CA-03: cabeçalho colado ao menu e conteúdo limitado em ${largura}px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 900 })
    await page.goto('/cadastros/kpis')
    const menu = await page.getByRole('navigation', { name: 'Principal' }).boundingBox()
    const area = await page.locator('main').boundingBox()
    const cabecalho = await page.locator('main > header').boundingBox()
    const cartao = await page.locator('main section').boundingBox()

    expect(cabecalho?.x).toBeCloseTo((menu?.x ?? 0) + (menu?.width ?? 0), 0)
    expect(cabecalho?.width).toBeCloseTo(area?.width ?? 0, 0)
    expect(cartao?.width).toBeLessThanOrEqual(LARGURA_MAXIMA_CONTEUDO)
    expect((cartao?.x ?? 0) - (area?.x ?? 0)).toBeCloseTo((area?.x ?? 0) + (area?.width ?? 0) - ((cartao?.x ?? 0) + (cartao?.width ?? 0)), 0)
  })
}

for (const largura of [1280, 1920]) {
  test(`CA-01b: no dashboard o cabeçalho ocupa a largura da área e o conteúdo respeita o limite em ${largura}px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 900 })
    await page.goto('/')
    const area = await page.locator('main').boundingBox()
    const cabecalho = await page.locator('main > header').boundingBox()
    const cartao = await page.locator('main section').first().boundingBox()

    expect(cabecalho?.width).toBeCloseTo(area?.width ?? 0, 0)
    expect(cartao?.width).toBeLessThanOrEqual(LARGURA_MAXIMA_CONTEUDO)
  })
}

for (const largura of [375, 1280]) {
  test(`CA-07: as telas de cadastro não rolam na horizontal em ${largura}px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    for (const endereco of CADASTROS) {
      await page.goto(endereco)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

      const rolagem = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)

      expect(rolagem, endereco).toBeLessThanOrEqual(0)
    }
  })
}
