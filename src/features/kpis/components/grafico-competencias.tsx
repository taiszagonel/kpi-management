import type { Formatador } from '@/components/design-system/graficos/tipos'
import type { ValorCompetencia } from '../utils/competencia'
import { calcularEscala } from '../utils/resumo-competencia'
import { ColunaCompetencia } from './coluna-competencia'
import { EixoValores, LinhaMedia, LinhasGrade, RotuloMedia } from './eixo-competencias'

const LARGURA_MES = 44
const MAXIMO_MESES_NA_IMPRESSAO = 12
const INTERVALO_MESES_NA_IMPRESSAO = 3

type PropsGrafico = {
  saldos: ValorCompetencia[]
  media: number
  indice: number
  formatarValor: Formatador
  formatarExato: Formatador
  aoEscolher: (competencia: string) => void
}

const mostrarFim = (faixa: HTMLDivElement | null) => { if (faixa) faixa.scrollLeft = faixa.scrollWidth }

/** Quando os meses não cabem, só as colunas rolam, a partir dos mais recentes; na impressão, todas se ajustam à largura. */
export function GraficoCompetencias({ saldos, media, indice, formatarValor, formatarExato, aoEscolher }: PropsGrafico) {
  const escala = calcularEscala(saldos.map(({ valor }) => valor))
  const espacarMeses = saldos.length > MAXIMO_MESES_NA_IMPRESSAO
  return (
    <div className="flex min-w-0 flex-1">
      <EixoValores escala={escala} formatarValor={formatarValor} />
      <div key={saldos.length} ref={mostrarFim} className="min-w-0 flex-1 overflow-x-auto">
        <div role="group" aria-label="Escolha a competência" className="relative flex justify-around print:min-w-0! print:pr-4" style={{ minWidth: saldos.length * LARGURA_MES }}>
          <LinhasGrade escala={escala} />
          {saldos.map((saldo, posicao) => (
            <ColunaCompetencia key={saldo.competencia} saldo={saldo} escala={escala} ativa={posicao === indice}
              valorExato={formatarExato(saldo.valor)} aoEscolher={() => aoEscolher(saldo.competencia)}
              ocultarMesNaImpressao={espacarMeses && (saldos.length - 1 - posicao) % INTERVALO_MESES_NA_IMPRESSAO !== 0} />
          ))}
          <LinhaMedia escala={escala} media={media} />
        </div>
      </div>
      <RotuloMedia escala={escala} media={media} />
    </div>
  )
}
