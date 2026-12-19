import { Botao, Dica } from '@/components/design-system'
import { IconeEditar, IconeExcluir, IconeVisualizar } from '@/components/icons'
import type { Kpi } from '../types/kpi'

export type AcaoKpi = 'visualizar' | 'editar' | 'excluir'

const ACOES = [
  { acao: 'visualizar', rotulo: 'Visualizar', Icone: IconeVisualizar },
  { acao: 'editar', rotulo: 'Editar', Icone: IconeEditar },
  { acao: 'excluir', rotulo: 'Excluir', Icone: IconeExcluir },
] as const

type Props = { kpi: Kpi; aoEscolher: (acao: AcaoKpi, kpi: Kpi) => void }

export function AcoesLinhaKpi({ kpi, aoEscolher }: Props) {
  return (
    <div className="flex justify-end gap-1">
      {ACOES.map(({ acao, rotulo, Icone }) => (
        <Dica key={acao} rotulo={rotulo}>
          <Botao variante="fantasma" tamanho="icone" aria-label={`${rotulo} ${kpi.codigo}`} onClick={() => aoEscolher(acao, kpi)}>
            <Icone aria-hidden />
          </Botao>
        </Dica>
      ))}
    </div>
  )
}
