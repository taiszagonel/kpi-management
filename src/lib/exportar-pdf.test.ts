import { afterEach, describe, expect, it, vi } from 'vitest'

const { capturarElementoPng, doc } = vi.hoisted(() => ({
  capturarElementoPng: vi.fn(),
  doc: { internal: { pageSize: { getWidth: () => 297, getHeight: () => 210 } }, getImageProperties: vi.fn(), addImage: vi.fn(), addPage: vi.fn(), save: vi.fn() },
}))
vi.mock('./exportar-imagem', () => ({ capturarElementoPng }))
vi.mock('jspdf', () => ({ jsPDF: vi.fn(function () { return doc }) }))

import { exportarElementoPdf } from './exportar-pdf'

const LARGURA_A4 = 297
const ALTURA_A4 = 210

describe('exportarElementoPdf', () => {
  afterEach(() => vi.clearAllMocks())

  it('CA-02: cabe numa página quando a imagem não passa da altura e salva com o nome dado', async () => {
    capturarElementoPng.mockResolvedValue('data:image/png;base64,AAA')
    doc.getImageProperties.mockReturnValue({ width: 1000, height: 500 })
    const elemento = document.createElement('div')

    await exportarElementoPdf(elemento, 'dashboard.pdf')

    expect(capturarElementoPng).toHaveBeenCalledWith(elemento)
    expect(doc.addImage).toHaveBeenCalledWith('data:image/png;base64,AAA', 'PNG', 0, 0, LARGURA_A4, 148.5)
    expect(doc.addPage).not.toHaveBeenCalled()
    expect(doc.save).toHaveBeenCalledWith('dashboard.pdf')
  })

  it('CA-02: quebra em páginas quando a imagem passa da altura da página', async () => {
    capturarElementoPng.mockResolvedValue('data:image/png;base64,AAA')
    doc.getImageProperties.mockReturnValue({ width: 1000, height: 1000 })

    await exportarElementoPdf(document.createElement('div'), 'dashboard.pdf')

    expect(doc.addImage).toHaveBeenCalledTimes(2)
    expect(doc.addImage).toHaveBeenNthCalledWith(2, 'data:image/png;base64,AAA', 'PNG', 0, -ALTURA_A4, LARGURA_A4, LARGURA_A4)
    expect(doc.addPage).toHaveBeenCalledOnce()
  })

  it('propaga a falha da captura sem salvar', async () => {
    capturarElementoPng.mockRejectedValue(new Error('falhou'))

    await expect(exportarElementoPdf(document.createElement('div'), 'x.pdf')).rejects.toThrow('falhou')
    expect(doc.save).not.toHaveBeenCalled()
  })
})
