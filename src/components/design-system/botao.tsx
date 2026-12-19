import { type VariantProps, cva } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const estilosBotao = cva(
  'foco-anel rounded-controle text-rotulo inline-flex items-center justify-center gap-2 px-4 transition-opacity duration-(--duracao-curta) hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variante: {
        primario: 'bg-primary text-primary-foreground',
        secundario: 'bg-secondary text-secondary-foreground',
        destrutivo: 'bg-destructive text-destructive-foreground',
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
