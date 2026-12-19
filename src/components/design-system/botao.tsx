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
      },
      tamanho: {
        pequeno: 'h-controle-pequeno',
        medio: 'h-controle-medio',
        grande: 'h-controle-grande',
      },
    },
    defaultVariants: { variante: 'primario', tamanho: 'medio' },
  },
)

type PropsBotao = ComponentProps<'button'> & VariantProps<typeof estilosBotao>

export function Botao({ className, variante, tamanho, type = 'button', ...props }: PropsBotao) {
  return <button type={type} className={cn(estilosBotao({ variante, tamanho }), className)} {...props} />
}
