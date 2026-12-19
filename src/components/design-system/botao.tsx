import { type VariantProps, cva } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const estilosBotao = cva(
  'foco-anel rounded-controle text-rotulo inline-flex items-center justify-center gap-2 px-4 transition-colors duration-(--duracao-curta) disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variante: {
        primario: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secundario: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover',
        destrutivo: 'bg-destructive text-destructive-foreground hover:bg-destructive-hover',
        fantasma: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
      },
      tamanho: {
        pequeno: 'h-controle-pequeno',
        medio: 'h-controle-medio',
        grande: 'h-controle-grande',
        icone: 'size-controle-pequeno px-0',
      },
    },
    defaultVariants: { variante: 'primario', tamanho: 'medio' },
  },
)

type PropsBase = Omit<ComponentProps<'button'>, 'aria-label'> & VariantProps<typeof estilosBotao>
type PropsBotao =
  | (PropsBase & { tamanho: 'icone'; 'aria-label': string })
  | (PropsBase & { tamanho?: Exclude<PropsBase['tamanho'], 'icone'>; 'aria-label'?: string })

export function Botao({ className, variante, tamanho, type = 'button', ...props }: PropsBotao) {
  return <button type={type} className={cn(estilosBotao({ variante, tamanho }), className)} {...props} />
}
