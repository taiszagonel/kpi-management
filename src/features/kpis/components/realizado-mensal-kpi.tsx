import { Cartao } from '@/components/design-system'
import { GraficoBarras } from '@/components/design-system/graficos'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import { formatarCompetencia, saldosPorCompetencia } from '../utils/competencia'
import { formatarValorExato } from '../utils/formatar-kpi'

/** Uma barra por competência com ajuste, com o saldo dos ajustes do mês; a competência mais recente fica em destaque. */
export function RealizadoMensalKpi({ kpi }: { kpi: Kpi }) {
  const saldos = saldosPorCompetencia(useLancamentos(kpi.id))
  const itens = saldos.map(({ competencia, valor }, indice) => ({
    id: competencia, nome: formatarCompetencia(competencia), valor, destaque: indice === saldos.length - 1,
  }))
  return (
    <Cartao titulo="Realizado por competência" nivelTitulo={2} className="break-inside-avoid">
      <GraficoBarras titulo="Realizado por competência" medida="Realizado do mês" itens={itens}
        formatarValor={(valor) => formatarValorExato(valor, kpi.unidade)} mensagemVazia="Nenhum ajuste registrado ainda." />
    </Cartao>
  )
}
