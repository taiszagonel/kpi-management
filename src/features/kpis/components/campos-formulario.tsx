import { Controller, useFormContext } from 'react-hook-form'
import { CampoSelecao, CampoSelecaoMultipla, type OpcaoSelecaoDados } from '@/components/design-system'
import type { KpiFormulario } from '../schemas/kpi-schema'

type PropsCampo = { nome: keyof KpiFormulario; rotulo: string; opcoes: OpcaoSelecaoDados[] }

export function CampoSelecaoFormulario({ nome, rotulo, opcoes }: PropsCampo) {
  const { control, formState } = useFormContext<KpiFormulario>()
  return (
    <Controller
      control={control}
      name={nome}
      render={({ field }) => (
        <CampoSelecao rotulo={rotulo} opcoes={opcoes} valor={String(field.value ?? '')} aoMudar={field.onChange} orientacao="Selecione" erro={formState.errors[nome]?.message} />
      )}
    />
  )
}

export function CampoRelacionadosFormulario({ opcoes }: { opcoes: OpcaoSelecaoDados[] }) {
  const { control } = useFormContext<KpiFormulario>()
  return (
    <Controller
      control={control}
      name="relacionados"
      render={({ field }) => (
        <CampoSelecaoMultipla rotulo="KPIs relacionados" opcoes={opcoes} valor={field.value} aoMudar={field.onChange} orientacao="Selecione (opcional)" />
      )}
    />
  )
}
