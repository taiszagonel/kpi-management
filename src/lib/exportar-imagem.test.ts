import { afterEach, describe, expect, it, vi } from 'vitest'

const { toPng } = vi.hoisted(() => ({ toPng: vi.fn() }))
vi.mock('html-to-image', () => ({ toPng }))

import { exportarElementoPng } from './exportar-imagem'

describe('exportarElementoPng', () => {
  afterEach(() => { vi.restoreAllMocks(); toPng.mockReset(); document.body.innerHTML = '' })

  it('captura o elemento, ignora o que é marcado e baixa o arquivo com o nome dado', async () => {
    toPng.mockResolvedValue('data:image/png;base64,AAA')
    const clique = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const elemento = document.createElement('section')
    document.body.append(elemento)

    await exportarElementoPng(elemento, 'grafico.png')

    const [alvo, opcoes] = toPng.mock.calls[0]
    expect(alvo).toBe(elemento)
    const ignorado = document.createElement('button')
    ignorado.setAttribute('data-exportar-ignorar', '')
    expect(opcoes.filter(ignorado)).toBe(false)
    expect(opcoes.filter(document.createElement('div'))).toBe(true)
    expect(opcoes.filter(document.createTextNode('texto'))).toBe(true)
    expect(clique).toHaveBeenCalledOnce()
    expect(elemento).not.toHaveAttribute('data-exportando')
  })

  it('remove a marca de exportação mesmo quando a captura falha', async () => {
    toPng.mockRejectedValue(new Error('falhou'))
    const elemento = document.createElement('section')
    document.body.append(elemento)

    await expect(exportarElementoPng(elemento, 'grafico.png')).rejects.toThrow('falhou')
    expect(elemento).not.toHaveAttribute('data-exportando')
  })
})
