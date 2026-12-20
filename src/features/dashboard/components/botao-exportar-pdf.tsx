import { type RefObject, useState } from 'react'
import { Botao } from '@/components/design-system'
import { IconeExportar } from '@/components/icons'
import { exportarElementoPdf } from '@/lib/exportar-pdf'

type Props = { alvo: RefObject<HTMLElement | null>; nomeArquivo: string; desativado?: boolean }

/** Baixa o elemento `alvo` como PDF; o botão fica fora da captura. */
export function BotaoExportarPdf({ alvo, nomeArquivo, desativado = false }: Props) {
  const [falhou, setFalhou] = useState(false)
  const [exportando, setExportando] = useState(false)
  const exportar = async () => {
    if (!alvo.current) return
    setFalhou(false)
    setExportando(true)
    try {
      await exportarElementoPdf(alvo.current, nomeArquivo)
    } catch {
      setFalhou(true)
    } finally {
      setExportando(false)
    }
  }
  return (
    <span data-exportar-ignorar className="flex items-center gap-3 print:hidden">
      {falhou && <span role="alert" className="text-corpo text-destructive">Não foi possível exportar o PDF.</span>}
      <Botao variante="secundario" disabled={desativado || exportando} onClick={exportar}>
        <IconeExportar aria-hidden />
        Exportar PDF
      </Botao>
    </span>
  )
}
