import { Botao, Gaveta } from '@/components/design-system'
import type { KpiFormulario } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'
import { DetalheKpi } from './detalhe-kpi'
import { FormularioKpi, ID_FORMULARIO_KPI } from './formulario-kpi'

export type ModoGavetaKpi = 'novo' | 'visualizar' | 'editar'

type Props = { modo: ModoGavetaKpi | null; kpi?: Kpi; aoFechar: () => void; aoSalvar: (valores: KpiFormulario) => void }

export function GavetaKpi({ modo, kpi, aoFechar, aoSalvar }: Props) {
  const titulos = { novo: 'Novo KPI', visualizar: `Visualizar ${kpi?.codigo}`, editar: `Editar ${kpi?.codigo}` }
  const rodape = modo === 'visualizar' ? (
    <Botao variante="secundario" onClick={aoFechar}>Fechar</Botao>
  ) : (
    <>
      <Botao variante="fantasma" onClick={aoFechar}>Cancelar</Botao>
      <Botao type="submit" form={ID_FORMULARIO_KPI}>Salvar</Botao>
    </>
  )
  return (
    <Gaveta aberta={modo !== null} aoMudarAberta={(aberta) => !aberta && aoFechar()} titulo={modo ? titulos[modo] : ''} tamanho="grande" rodape={rodape}>
      {modo === 'visualizar' && kpi && <DetalheKpi kpi={kpi} />}
      {modo === 'novo' && <FormularioKpi aoSalvar={aoSalvar} />}
      {modo === 'editar' && kpi && <FormularioKpi kpi={kpi} aoSalvar={aoSalvar} />}
    </Gaveta>
  )
}
