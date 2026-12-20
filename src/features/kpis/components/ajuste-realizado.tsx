import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Botao, CampoTexto, Cartao } from '@/components/design-system'
import { type AjusteFormulario, ajusteSchema, converterQuantidade } from '../schemas/ajuste-schema'
import type { Kpi } from '../types/kpi'
import { ajustarRealizado, calcularAjuste, type SentidoAjuste } from '../utils/ajustar-realizado'
import { lerKpi } from '../utils/leitura-kpi'
import { CampoGrande } from './campo-grande'
import { ParcelaAjuste } from './parcela-ajuste'
import { SeletorSentido } from './seletor-sentido'

const VAZIO: AjusteFormulario = { quantidade: '', observacao: '' }
const SINAL = 'text-titulo-pagina text-muted-foreground font-light @3xl:pt-5'

/** Como o KPI ficaria depois do ajuste; nulo enquanto a quantidade não é válida. */
function preverAjuste(kpi: Kpi, texto: string, sentido: SentidoAjuste) {
  if (!ajusteSchema.shape.quantidade.safeParse(texto).success) return null
  return lerKpi({ ...kpi, realizado: calcularAjuste(kpi.realizado, converterQuantidade(texto), sentido).novo })
}

export function AjusteRealizado({ kpi }: { kpi: Kpi }) {
  const [sentido, definirSentido] = useState<SentidoAjuste>('incrementar')
  const { register, handleSubmit, reset, control, formState } = useForm<AjusteFormulario>({ resolver: zodResolver(ajusteSchema), defaultValues: VAZIO })
  const registrar = handleSubmit((valores) => {
    ajustarRealizado(kpi, converterQuantidade(valores.quantidade), sentido, valores.observacao)
    reset(VAZIO)
  })
  const atual = lerKpi(kpi)
  const previa = preverAjuste(kpi, useWatch({ control, name: 'quantidade' }), sentido)
  return (
    <Cartao titulo="Ajustar realizado" nivelTitulo={2} className="print:hidden">
      <form noValidate onSubmit={(evento) => { evento.preventDefault(); void registrar() }} className="@container">
        <SeletorSentido valor={sentido} aoMudar={definirSentido} />
        <div className="mt-6 grid gap-x-6 gap-y-3 @3xl:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <ParcelaAjuste rotulo="Realizado atual" valor={atual.realizado} nota={`${atual.atingimento} da meta`} />
          <span aria-hidden className={SINAL}>{sentido === 'incrementar' ? '+' : '−'}</span>
          <CampoGrande rotulo="Quantidade" erro={formState.errors.quantidade?.message} {...register('quantidade')} />
          <span aria-hidden className={SINAL}>=</span>
          <ParcelaAjuste destaque rotulo="Novo realizado" valor={previa?.realizado ?? '—'} nota={previa ? `${previa.atingimento} da meta` : 'Informe a quantidade'} />
        </div>
        <div className="mt-6 flex flex-col gap-4 border-t pt-6 @2xl:flex-row @2xl:items-center">
          <CampoTexto className="flex-1" rotulo="Observação (opcional)" {...register('observacao')} />
          <Botao type="submit" tamanho="grande">Registrar ajuste</Botao>
        </div>
      </form>
    </Cartao>
  )
}
