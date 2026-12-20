import { Botao, Gaveta } from '@/components/design-system'
import type { KpiFormulario } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'
import { FormularioKpi, ID_FORMULARIO_KPI } from './formulario-kpi'

export type ModoGavetaKpi = 'novo' | 'editar'

type Props = { modo: ModoGavetaKpi | null; kpi?: Kpi; aoFechar: () => void; aoSalvar: (valores: KpiFormulario) => void }

export function GavetaKpi({ modo, kpi, aoFechar, aoSalvar }: Props) {
  const titulos = { novo: 'Novo KPI', editar: `Editar ${kpi?.codigo}` }
  const rodape = (
    <>
      <Botao variante="fantasma" onClick={aoFechar}>Cancelar</Botao>
      <Botao type="submit" form={ID_FORMULARIO_KPI}>Salvar</Botao>
    </>
  )
  return (
    <Gaveta aberta={modo !== null} aoMudarAberta={(aberta) => !aberta && aoFechar()} titulo={modo ? titulos[modo] : ''} tamanho="grande" rodape={rodape}>
      {modo === 'novo' && <FormularioKpi aoSalvar={aoSalvar} />}
      {modo === 'editar' && kpi && <FormularioKpi kpi={kpi} aoSalvar={aoSalvar} />}
    </Gaveta>
  )
}
