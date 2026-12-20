import type { Periodicidade } from '../types/kpi'
import { periodoDe } from '../utils/periodo'

/** Informa a que período da periodicidade a competência escolhida pertence. */
export function AvisoPeriodo({ periodicidade, competencia }: { periodicidade: Periodicidade; competencia: string }) {
  return (
    <p className="text-nota text-muted-foreground mt-4">
      A competência pertence ao período {periodoDe(periodicidade, competencia).rotulo} ({periodicidade.toLowerCase()}).
    </p>
  )
}
