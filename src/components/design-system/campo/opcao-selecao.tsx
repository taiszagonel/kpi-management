import type { ReactNode } from 'react'
import { SelectItem } from '@/components/ui/select'

export type OpcaoSelecaoDados = {
  valor: string
  rotulo: string
  desabilitada?: boolean
  icone?: ReactNode
}

export function OpcaoSelecao({ valor, rotulo, desabilitada, icone }: OpcaoSelecaoDados) {
  return (
    <SelectItem value={valor} disabled={desabilitada} className="text-corpo">
      {icone}
      {rotulo}
    </SelectItem>
  )
}
