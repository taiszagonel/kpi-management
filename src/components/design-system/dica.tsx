import type { ReactNode } from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

type PropsDica = {
  rotulo: string
  lado?: 'top' | 'right' | 'bottom' | 'left'
  desativada?: boolean
  children: ReactNode
}

// O filho precisa ser um único elemento, que recebe o gatilho (`asChild`).
export function Dica({ rotulo, lado = 'top', desativada = false, children }: PropsDica) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        {!desativada && (
          <TooltipContent side={lado} sideOffset={8}>
            {rotulo}
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}
