import { type MouseEvent, useState } from 'react'
import { Botao, Dica } from '@/components/design-system'
import { IconeExportar } from '@/components/icons'
import { exportarElementoPng } from '@/lib/exportar-imagem'

type Props = { titulo: string; nomeArquivo: string; desativado?: boolean }

/** Botão de ícone no cabeçalho de um card de gráfico: baixa o card (a `section` mais próxima) como PNG. */
export function BotaoExportarGrafico({ titulo, nomeArquivo, desativado = false }: Props) {
  const [falhou, setFalhou] = useState(false)
  const [exportando, setExportando] = useState(false)
  const exportar = async (evento: MouseEvent<HTMLButtonElement>) => {
    const card = evento.currentTarget.closest('section')
    if (!card) return
    setFalhou(false)
    setExportando(true)
    try {
      await exportarElementoPng(card, nomeArquivo)
    } catch {
      setFalhou(true)
    } finally {
      setExportando(false)
    }
  }
  return (
    <span data-exportar-ignorar className="flex items-center gap-2 print:hidden">
      {falhou && <span role="alert" className="text-corpo text-destructive">Não foi possível exportar o gráfico.</span>}
      <Dica rotulo="Exportar gráfico">
        <Botao tamanho="icone" variante="secundario" aria-label={`Exportar gráfico ${titulo}`} disabled={desativado || exportando} onClick={exportar}>
          <IconeExportar aria-hidden />
        </Botao>
      </Dica>
    </span>
  )
}
