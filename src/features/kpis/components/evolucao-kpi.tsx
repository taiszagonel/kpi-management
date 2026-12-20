import { Cartao } from '@/components/design-system'
import { GraficoArea } from '@/components/design-system/graficos'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import { formatarDataHora, formatarValorExato } from '../utils/formatar-kpi'

/** O gráfico parte do valor anterior ao primeiro ajuste; sem ajustes não há evolução a mostrar. */
export function EvolucaoKpi({ kpi }: { kpi: Kpi }) {
  const lancamentos = useLancamentos(kpi.id)
  const categorias = lancamentos.length === 0 ? [] : ['Início', ...lancamentos.map(({ data }) => formatarDataHora(data))]
  const realizados = lancamentos.length === 0 ? [] : [lancamentos[0].anterior, ...lancamentos.map(({ novo }) => novo)]
  const series = [
    { id: 'realizado', nome: 'Realizado', valores: realizados },
    { id: 'meta', nome: 'Meta', valores: realizados.map(() => kpi.meta) },
  ]
  return (
    <Cartao titulo="Evolução do realizado" nivelTitulo={2} className="break-inside-avoid">
      <GraficoArea titulo="Evolução do realizado" categorias={categorias} series={series}
        formatarValor={(valor) => formatarValorExato(valor, kpi.unidade)} mensagemVazia="Nenhum ajuste registrado ainda." />
    </Cartao>
  )
}
