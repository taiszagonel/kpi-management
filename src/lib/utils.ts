import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const mesclarClasses = extendTailwindMerge({
  extend: {
    theme: {
      text: ['indicador', 'titulo-destaque', 'titulo-pagina', 'titulo-secao', 'titulo-cartao', 'corpo', 'rotulo', 'nota', 'legenda'],
      radius: ['etiqueta', 'controle', 'cartao', 'painel'],
      shadow: ['cartao', 'elevada'],
      spacing: ['controle-pequeno', 'controle-medio', 'controle-grande', 'controle-campo'],
    },
  },
})

export function cn(...classes: ClassValue[]) {
  return mesclarClasses(clsx(classes))
}
