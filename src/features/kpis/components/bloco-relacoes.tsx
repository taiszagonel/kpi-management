import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoKpis } from '../data/colecao-kpis'
import { Bloco } from './bloco'
import { CampoRelacionadosFormulario } from './campos-formulario'

export function BlocoRelacoes({ excluirId }: { excluirId?: string }) {
  const kpis = useColecaoEmMemoria(colecaoKpis)
  const opcoes = kpis.filter((kpi) => kpi.id !== excluirId).map((kpi) => ({ valor: kpi.codigo, rotulo: `${kpi.codigo} — ${kpi.nome}` }))
  return (
    <Bloco titulo="Relações">
      <CampoRelacionadosFormulario opcoes={opcoes} />
    </Bloco>
  )
}
