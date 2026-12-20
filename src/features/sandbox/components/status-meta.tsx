import { IconeAlta, IconeAlvo, IconeQueda } from '@/components/icons'
import { cn } from '@/lib/utils'

type PropsStatusMeta = { atingiu: boolean; menorMelhor: boolean; className?: string }

/** Situação do período diante da meta, sempre com ícone e texto (nunca só a cor). */
export function StatusMeta({ atingiu, menorMelhor, className }: PropsStatusMeta) {
  const Fora = menorMelhor ? IconeAlta : IconeQueda
  const Icone = atingiu ? IconeAlvo : Fora
  const foraDaMeta = menorMelhor ? 'Acima da meta' : 'Abaixo da meta'
  return (
    <span className={cn('text-nota inline-flex items-center gap-1 font-medium', atingiu ? 'text-sucesso' : 'text-destructive', className)}>
      <Icone aria-hidden className="size-3.5" />
      {atingiu ? 'Na meta' : foraDaMeta}
    </span>
  )
}
