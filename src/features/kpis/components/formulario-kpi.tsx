import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoKpis } from '../data/colecao-kpis'
import { type KpiFormulario, VALORES_INICIAIS_KPI, criarKpiSchema } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'
import { kpiParaFormulario } from '../utils/kpi-para-formulario'
import { somaPesos } from '../utils/pesos'
import { BlocoGestao, BlocoIdentificacao, BlocoMedicao } from './blocos-formulario'
import { BlocoRelacoes } from './bloco-relacoes'

export const ID_FORMULARIO_KPI = 'formulario-kpi'

type Props = { kpi?: Kpi; aoSalvar: (valores: KpiFormulario) => void }

/** Com `kpi`, edita: vem preenchido e o código do próprio KPI não conta como repetido. */
export function FormularioKpi({ kpi, aoSalvar }: Props) {
  const kpis = useColecaoEmMemoria(colecaoKpis)
  const schema = useMemo(() => {
    const outros = kpis.filter((outro) => outro.id !== kpi?.id)
    return criarKpiSchema(outros.map((outro) => outro.codigo), somaPesos(outros))
  }, [kpis, kpi?.id])
  const form = useForm<KpiFormulario>({ resolver: zodResolver(schema), defaultValues: kpi ? kpiParaFormulario(kpi) : VALORES_INICIAIS_KPI })
  return (
    <FormProvider {...form}>
      <form id={ID_FORMULARIO_KPI} noValidate onSubmit={form.handleSubmit(aoSalvar)} className="space-y-6">
        <BlocoIdentificacao />
        <BlocoMedicao />
        <BlocoGestao />
        <BlocoRelacoes excluirId={kpi?.id} />
      </form>
    </FormProvider>
  )
}
