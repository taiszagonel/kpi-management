import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

const BASE = 'foco-anel rounded-controle text-rotulo inline-flex items-center justify-center gap-2 transition-colors duration-(--duracao-curta)'
const ESTILOS = {
  secundario: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover h-controle-medio px-4',
  icone: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground size-controle-pequeno',
}

type Props = { para: string; variante: keyof typeof ESTILOS; 'aria-label'?: string; children: ReactNode }

/** Link com a aparência dos botões do design system (o `Botao` não navega). */
export function LinkBotao({ para, variante, children, ...props }: Props) {
  return <Link to={para} className={cn(BASE, ESTILOS[variante])} {...props}>{children}</Link>
}
