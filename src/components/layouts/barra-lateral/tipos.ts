import type { ComponentType, SVGProps } from 'react'

export type IconeNavegacao = ComponentType<SVGProps<SVGSVGElement>>

export type CorSubitem = 'informacao' | 'alerta' | 'destructive' | 'sucesso'

export type SubitemNavegacao = {
  id: string
  rotulo: string
  rota: string
  cor?: CorSubitem
  icone?: IconeNavegacao
  contador?: number
}

export type ItemNavegacao = {
  id: string
  rotulo: string
  icone: IconeNavegacao
  rota?: string
  contador?: number
  subitens?: SubitemNavegacao[]
}
