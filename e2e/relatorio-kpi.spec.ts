import { expect, test } from '@playwright/test'

const RELATORIO = '/kpis/kpi-1'

test('CA-06: o ajuste aparece no dashboard', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Dúvidas respondidas/ }).click()
  await page.getByRole('textbox', { name: 'Realizado do mês' }).fill('4')
  await page.getByRole('button', { name: 'Registrar ajuste' }).click()
  await expect(page.getByRole('heading', { name: 'Histórico de ajustes' })).toBeVisible()

  await page.getByRole('link', { name: 'Dashboard' }).click()

  await expect(page.getByRole('link', { name: /Dúvidas respondidas/ })).toContainText('100%')
})

test('CA-08: a impressão oculta menu e controles', async ({ page }) => {
  await page.goto(RELATORIO)
  await expect(page.getByRole('heading', { level: 1, name: 'Dúvidas respondidas' })).toBeVisible()

  await page.emulateMedia({ media: 'print' })

  await expect(page.getByRole('complementary')).toBeHidden()
  await expect(page.getByTestId('marca-dagua')).toBeHidden()
  await expect(page.getByRole('button', { name: 'Exportar PDF' })).toBeHidden()
  await expect(page.getByRole('textbox', { name: 'Realizado do mês' })).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Realizado', exact: true })).toBeVisible()
})

test('CA-03.05: a impressão oculta a coluna Ações do histórico', async ({ page }) => {
  await page.goto(RELATORIO)
  await page.getByRole('textbox', { name: 'Realizado do mês' }).fill('4')
  await page.getByRole('button', { name: 'Registrar ajuste' }).click()
  await expect(page.getByRole('columnheader', { name: 'Ações' })).toBeVisible()

  await page.emulateMedia({ media: 'print' })

  await expect(page.getByRole('columnheader', { name: 'Ações' })).toBeHidden()
  await expect(page.getByRole('columnheader', { name: 'Novo valor' })).toBeVisible()
})

for (const largura of [375, 1280]) {
  test(`CA-10: não rola na horizontal em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 })
    await page.goto(RELATORIO)
    await expect(page.getByRole('heading', { name: 'Ficha do KPI' })).toBeVisible()

    const rolagem = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)

    expect(rolagem).toBeLessThanOrEqual(0)
  })
}

test('CA-02.01: o título ocupa a largura e a descrição e os botões ficam abaixo', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(RELATORIO)
  const titulo = await page.getByRole('heading', { level: 1 }).boundingBox()
  const descricao = await page.locator('main > header p').nth(1).boundingBox()
  const voltar = await page.getByRole('link', { name: 'Voltar' }).boundingBox()
  const exportar = await page.getByRole('button', { name: 'Exportar PDF' }).boundingBox()

  const direita = (exportar?.x ?? 0) + (exportar?.width ?? 0)
  expect(descricao?.y).toBeGreaterThanOrEqual((titulo?.y ?? 0) + (titulo?.height ?? 0))
  expect(voltar?.y).toBeGreaterThanOrEqual((titulo?.y ?? 0) + (titulo?.height ?? 0))
  expect(voltar?.x).toBeGreaterThan((descricao?.x ?? 0) + (descricao?.width ?? 0))
  expect(direita).toBeCloseTo((titulo?.x ?? 0) + (titulo?.width ?? 0), 0)
})

test('CA-02.02: nome longo não rola na horizontal no celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/kpis/kpi-5')
  const descricao = await page.locator('main > header p').nth(1).boundingBox()
  const voltar = await page.getByRole('link', { name: 'Voltar' }).boundingBox()

  expect(voltar?.y).toBeGreaterThanOrEqual((descricao?.y ?? 0) + (descricao?.height ?? 0))
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
})

test('CA-06: exporta o gráfico de evolução como PNG', async ({ page }) => {
  await page.goto(RELATORIO)
  await page.getByRole('textbox', { name: 'Realizado do mês' }).fill('4')
  await page.getByRole('button', { name: 'Registrar ajuste' }).click()
  const botao = page.getByRole('button', { name: 'Exportar gráfico Evolução do realizado' })
  await expect(botao).toBeEnabled()

  const [download] = await Promise.all([page.waitForEvent('download'), botao.click()])

  expect(download.suggestedFilename()).toMatch(/^kpi-.*-evolucao-do-realizado-\d{4}-\d{2}-\d{2}\.png$/)
})

test('D-41: a evolução desenha a linha com o destaque do período e a zona da meta', async ({ page }) => {
  await page.goto(RELATORIO)
  await page.getByRole('textbox', { name: 'Realizado do mês' }).fill('4')
  await page.getByRole('button', { name: 'Registrar ajuste' }).click()
  const card = page.locator('section', { has: page.getByRole('heading', { name: 'Evolução do realizado' }) })

  await expect(card.getByText(/^Realizado em \d{2}\/\d{4}$/)).toBeVisible()
  await expect(card.getByText('Zona da meta')).toBeVisible()
  await expect(card.locator('.recharts-line-dots circle')).toBeVisible()
})

test('CA-05: a impressão oculta os botões de exportar gráfico', async ({ page }) => {
  await page.goto(RELATORIO)
  await expect(page.getByRole('button', { name: 'Exportar gráfico Realizado por competência' })).toBeVisible()

  await page.emulateMedia({ media: 'print' })

  await expect(page.getByRole('button', { name: /Exportar gráfico/ })).toHaveCount(0)
})
