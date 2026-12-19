import { expect, test, type Page } from '@playwright/test'

const CORES = ['#efac14', '#374a66', '#fafafa', '#afafc3', '#000000', '#fceed6', '#eaeff7', '#edeff1']
const GRADIENTES = ['#efac14 → #ffcb56', '#efac14 → #fceed6', '#374a66 → #202b3b → #161e29', '#afafc3 → #edeff1', '#edeff1 → #fafafa']
const PESOS = ['300', '400', '600', '700', '800']
const FONTE = 'Plus Jakarta Sans Variable'
const BOTAO_TEMA = { name: 'Tema escuro da página' }

function paraHexadecimal(page: Page, cor: string) {
  return page.evaluate((valor) => {
    const contexto = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    contexto.fillStyle = valor
    contexto.fillRect(0, 0, 1, 1)
    const [r, g, b] = contexto.getImageData(0, 0, 1, 1).data
    return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`
  }, cor)
}

async function abrirNoTema(page: Page, tema: 'claro' | 'escuro') {
  await page.goto('/design-system')
  if (tema === 'escuro') await page.getByRole('button', BOTAO_TEMA).click()
  await expect(page.getByRole('button', BOTAO_TEMA)).toHaveAttribute('aria-pressed', String(tema === 'escuro'))
}

test('mostra as cores, os gradientes e a fonte da marca', async ({ page }) => {
  await page.goto('/design-system')
  await expect(page).toHaveTitle('Design system | FI KPI')

  for (const codigo of CORES) {
    const cor = page.locator(`[data-cor="${codigo}"]`)
    await expect(cor).toBeVisible()
    expect(await paraHexadecimal(page, await cor.evaluate((el) => getComputedStyle(el).backgroundColor))).toBe(codigo)
  }
  for (const gradiente of GRADIENTES) await expect(page.getByText(gradiente, { exact: true })).toBeVisible()

  const amostras = page.locator('[data-fonte="pesos"] li')
  const estilos = await amostras.evaluateAll((itens) =>
    itens.map((el) => ({ peso: getComputedStyle(el).fontWeight, familia: getComputedStyle(el).fontFamily, estilo: getComputedStyle(el).fontStyle })),
  )
  expect(estilos.map((e) => e.peso).slice(0, 5)).toEqual(PESOS)
  expect(estilos.every((e) => e.familia.includes(FONTE))).toBe(true)
  expect(estilos.at(-1)?.estilo).toBe('italic')
  expect(await page.evaluate(() => document.fonts.check('800 16px "Plus Jakarta Sans Variable"'))).toBe(true)
})

test('aplica a fonte nova nos componentes', async ({ page }) => {
  await page.goto('/design-system')

  for (const seletor of ['main button', 'main input', '#tabela table td', '#tabela table th', 'nav[aria-label="Principal"] a']) {
    const alvo = page.locator(seletor).first()
    await alvo.scrollIntoViewIfNeeded()
    expect(await alvo.evaluate((el) => getComputedStyle(el).fontFamily), seletor).toContain(FONTE)
  }
  expect(await page.locator('#tabela table td:not(.w-8)').first().evaluate((el) => getComputedStyle(el).fontVariantNumeric)).toContain('tabular-nums')
  expect(await page.locator('#totalizadores .text-indicador').first().evaluate((el) => getComputedStyle(el).fontVariantNumeric)).toContain('tabular-nums')
})

for (const tema of ['claro', 'escuro'] as const) {
  test(`mostra todos os tokens no tema ${tema}`, async ({ page }) => {
    await abrirNoTema(page, tema)

    const tokens = page.locator('[data-token]')
    expect(await tokens.count()).toBeGreaterThan(30)
    for (const token of await tokens.all()) {
      const valor = (await token.locator('[data-valor]').textContent()) ?? ''
      const amostra = await token.locator('div').evaluate((el) => getComputedStyle(el).backgroundColor)
      expect(valor).toMatch(/^#[0-9a-f]{6}$/)
      expect(valor).toBe(await paraHexadecimal(page, amostra))
    }
    const fundo = tema === 'claro' ? '#fafafa' : '#161e29'
    await expect(page.locator('[data-token="background"] [data-valor]')).toHaveText(fundo)
  })

  test(`todos os pares de texto e fundo passam no AA no tema ${tema}`, async ({ page }) => {
    await abrirNoTema(page, tema)

    const pares = page.locator('[data-par]')
    expect(await pares.count()).toBeGreaterThan(30)
    const reprovados = await pares.evaluateAll((itens) =>
      itens.filter((el) => el.getAttribute('data-aprovado') !== 'true').map((el) => el.getAttribute('data-par')),
    )
    expect(reprovados).toEqual([])
  })
}

test('troca só a área da página de tema', async ({ page }) => {
  await abrirNoTema(page, 'escuro')

  await expect(page.getByTestId('area-tema')).toHaveClass(/dark/)
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await expect(page.getByRole('navigation', { name: 'Principal' })).not.toHaveClass(/dark/)
})

test('navega pelas seções por teclado', async ({ page }) => {
  await page.goto('/design-system')
  await page.getByRole('link', { name: 'Cores e gradientes' }).focus()

  for (const secao of ['cores', 'tipografia', 'tokens', 'contraste', 'botoes', 'campos', 'cartao', 'totalizadores', 'graficos', 'tabela', 'barra-lateral', 'cabecalho-pagina', 'gaveta', 'logo']) {
    await expect(page.locator(`a[href="#${secao}"]`)).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(new RegExp(`#${secao}$`))
    await expect(page.locator(`#${secao}-titulo`)).toBeInViewport()
    await page.locator(`a[href="#${secao}"]`).focus()
    await page.keyboard.press('Tab')
  }
})

for (const largura of [375, 1280]) {
  test(`não rola na horizontal em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await page.goto('/design-system')

    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(sobra).toBeLessThanOrEqual(0)
  })
}
