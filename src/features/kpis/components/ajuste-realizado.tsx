import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { cn } from '@/lib/utils'
import { Botao, CampoSelecao, Cartao } from '@/components/design-system'
import { type AjusteFormulario, converterQuantidade, criarAjusteSchema } from '../schemas/ajuste-schema'
import type { Kpi } from '../types/kpi'
import { ajustarRealizado, type SentidoAjuste } from '../utils/ajustar-realizado'
import { competenciaAtual, formatarCompetencia, listarCompetencias } from '../utils/competencia'
import { ehMenorMelhor } from '../utils/polaridade'
import { AvisoPeriodo } from './aviso-periodo'
import { CampoGrande } from './campo-grande'
import { SeletorSentido } from './seletor-sentido'

const valoresIniciais = (): AjusteFormulario => ({ quantidade: '', competencia: competenciaAtual() })
const opcoesCompetencia = () => listarCompetencias().map((valor) => ({ valor, rotulo: formatarCompetencia(valor) }))

export function AjusteRealizado({ kpi }: { kpi: Kpi }) {
  const menorMelhor = ehMenorMelhor(kpi.polaridade)
  const [sentido, definirSentido] = useState<SentidoAjuste>('incrementar')
  const { register, handleSubmit, reset, control, formState } = useForm<AjusteFormulario>({ resolver: zodResolver(criarAjusteSchema(menorMelhor)), defaultValues: valoresIniciais() })
  const competencia = useWatch({ control, name: 'competencia' })
  const registrar = handleSubmit(({ quantidade, competencia }) => {
    ajustarRealizado(kpi, { quantidade: converterQuantidade(quantidade), sentido, competencia })
    reset({ quantidade: '', competencia })
  })
  return (
    <Cartao titulo="Ajustar realizado" nivelTitulo={2} className="print:hidden">
      <form noValidate onSubmit={(evento) => { evento.preventDefault(); void registrar() }} className="@container">
        {!menorMelhor && <SeletorSentido valor={sentido} aoMudar={definirSentido} />}
        <div className={cn('flex flex-col gap-6 @2xl:flex-row @2xl:items-end', !menorMelhor && 'mt-6')}>
          <CampoGrande rotulo="Realizado do mês" erro={formState.errors.quantidade?.message} {...register('quantidade')} />
          <Controller name="competencia" control={control} render={({ field, fieldState }) => (
            <CampoSelecao className="@2xl:w-48" rotulo="Competência" opcoes={opcoesCompetencia()} valor={field.value} aoMudar={field.onChange} erro={fieldState.error?.message} />
          )} />
          <Botao type="submit" tamanho="grande">Registrar ajuste</Botao>
        </div>
        <AvisoPeriodo periodicidade={kpi.periodicidade} competencia={competencia} />
      </form>
    </Cartao>
  )
}
