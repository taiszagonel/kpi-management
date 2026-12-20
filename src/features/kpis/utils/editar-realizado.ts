import { colecaoKpis } from '../data/colecao-kpis'
import type { Kpi, Polaridade } from '../types/kpi'
import { acumuladoPorCompetencia, competenciaAtual, valorMaisRecente } from './competencia'
import { lancarValorCompetencia } from './ajustar-realizado'
import { lancamentosDoKpi, registrarMudanca } from './lancamentos'
import { ehMenorMelhor } from './polaridade'

const OBSERVACAO = 'Edição do cadastro'

function recalcularRealizado(item: Kpi, novaPolaridade: Polaridade) {
  const lancamentos = lancamentosDoKpi(item.id)
  if (lancamentos.length === 0) return
  const realizado = ehMenorMelhor(novaPolaridade)
    ? valorMaisRecente(lancamentos, item.realizado)
    : (acumuladoPorCompetencia(lancamentos[0].anterior, lancamentos).at(-1)?.valor ?? item.realizado)
  colecaoKpis.atualizar(item.id, { realizado })
}

/** Reflete no histórico o realizado e a polaridade editados no cadastro; chamar após gravar os dados do KPI. */
export function aplicarEdicaoRealizado(item: Kpi, dados: Pick<Kpi, 'realizado' | 'polaridade'>) {
  const editado = dados.realizado !== item.realizado
  const competencia = competenciaAtual()
  if (editado && ehMenorMelhor(dados.polaridade)) {
    lancarValorCompetencia({ ...item, ...dados }, { quantidade: dados.realizado, competencia }, OBSERVACAO)
  } else if (editado) {
    registrarMudanca({ kpiId: item.id, anterior: item.realizado, novo: dados.realizado, competencia }, OBSERVACAO)
  } else if (dados.polaridade !== item.polaridade) {
    recalcularRealizado(item, dados.polaridade)
  }
}
