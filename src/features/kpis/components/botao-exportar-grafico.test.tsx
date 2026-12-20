import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { exportarElementoPng } from '@/lib/exportar-imagem'
import { BotaoExportarGrafico } from './botao-exportar-grafico'

vi.mock('@/lib/exportar-imagem', () => ({ exportarElementoPng: vi.fn() }))

const renderizar = (desativado = false) => render(
  <section data-testid="card"><BotaoExportarGrafico titulo="Evolução do realizado" nomeArquivo="x.png" desativado={desativado} /></section>,
)

describe('BotaoExportarGrafico', () => {
  afterEach(() => vi.clearAllMocks())

  it('CA-01/CA-02: exporta o card que contém o botão com o nome do arquivo', async () => {
    vi.mocked(exportarElementoPng).mockResolvedValue()
    renderizar()
    await userEvent.click(screen.getByRole('button', { name: 'Exportar gráfico Evolução do realizado' }))
    expect(exportarElementoPng).toHaveBeenCalledWith(screen.getByTestId('card'), 'x.png')
  })

  it('CA-03: fica desabilitado sem dados', () => {
    renderizar(true)
    expect(screen.getByRole('button', { name: 'Exportar gráfico Evolução do realizado' })).toBeDisabled()
  })

  it('CA-04: avisa quando a captura falha', async () => {
    vi.mocked(exportarElementoPng).mockRejectedValue(new Error('falhou'))
    renderizar()
    await userEvent.click(screen.getByRole('button', { name: 'Exportar gráfico Evolução do realizado' }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível exportar o gráfico.'))
  })
})
