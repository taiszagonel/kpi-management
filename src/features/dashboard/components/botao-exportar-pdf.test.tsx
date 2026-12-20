import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { exportarElementoPdf } from '@/lib/exportar-pdf'
import { BotaoExportarPdf } from './botao-exportar-pdf'

vi.mock('@/lib/exportar-pdf', () => ({ exportarElementoPdf: vi.fn() }))

const renderizar = (desativado = false) => {
  const alvo = createRef<HTMLDivElement>()
  render(<><div ref={alvo} data-testid="alvo" /><BotaoExportarPdf alvo={alvo} nomeArquivo="d.pdf" desativado={desativado} /></>)
}
const botao = () => screen.getByRole('button', { name: 'Exportar PDF' })

describe('BotaoExportarPdf', () => {
  afterEach(() => vi.clearAllMocks())

  it('CA-01/CA-02: exporta o elemento alvo com o nome do arquivo', async () => {
    vi.mocked(exportarElementoPdf).mockResolvedValue()
    renderizar()
    await userEvent.click(botao())
    expect(exportarElementoPdf).toHaveBeenCalledWith(screen.getByTestId('alvo'), 'd.pdf')
  })

  it('CA-03: fica desabilitado quando desativado', () => {
    renderizar(true)
    expect(botao()).toBeDisabled()
  })

  it('CA-04: avisa quando a exportação falha', async () => {
    vi.mocked(exportarElementoPdf).mockRejectedValue(new Error('falhou'))
    renderizar()
    await userEvent.click(botao())
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível exportar o PDF.'))
  })

  it('CA-05: é marcado para ficar fora da captura', () => {
    renderizar()
    expect(botao().closest('[data-exportar-ignorar]')).not.toBeNull()
  })
})
