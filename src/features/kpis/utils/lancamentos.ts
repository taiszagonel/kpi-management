import { colecaoLancamentos } from '../data/colecao-lancamentos'
import type { Kpi } from '../types/kpi'
import { ehMenorMelhor } from './polaridade'

const PRECISAO = 1e6

export const arredondar = (valor: number) => Math.round(valor * PRECISAO) / PRECISAO

type Mudanca = { kpiId: string; anterior: number; novo: number; competencia: string; gravarSemMudanca?: boolean }

export const lancamentosDoKpi = (kpiId: string) => colecaoLancamentos.listar().filter((lancamento) => lancamento.kpiId === kpiId)

/** Grava o lançamento da mudança do realizado; sem mudança, não grava, salvo com `gravarSemMudanca`. */
export function registrarMudanca({ kpiId, anterior, novo, competencia, gravarSemMudanca }: Mudanca, observacao: string) {
  if (anterior === novo && !gravarSemMudanca) return
  colecaoLancamentos.adicionar({
    id: crypto.randomUUID(), kpiId, data: new Date().toISOString(), competencia,
    anterior, variacao: arredondar(novo - anterior), novo, observacao,
  })
}

export function removerLancamentos(kpiId: string) {
  lancamentosDoKpi(kpiId).forEach(({ id }) => colecaoLancamentos.remover(id))
}

/** Refaz anterior, variação e novo dos lançamentos seguintes: "Quanto menos, melhor" preserva o novo valor; a outra polaridade, a variação. */
function refazSeguintes(lancamentos: ReturnType<typeof lancamentosDoKpi>, menorMelhor: boolean) {
  lancamentos.reduce((anterior, lancamento) => {
    const variacao = menorMelhor ? arredondar(lancamento.novo - anterior) : lancamento.variacao
    const novo = menorMelhor ? lancamento.novo : arredondar(anterior + variacao)
    colecaoLancamentos.atualizar(lancamento.id, { anterior, variacao, novo })
    return novo
  }, 0)
}

/** Exclui o lançamento e refaz os seguintes da mesma competência do KPI. */
export function excluirLancamento({ id: kpiId, polaridade }: Pick<Kpi, 'id' | 'polaridade'>, id: string) {
  const alvo = colecaoLancamentos.listar().find((lancamento) => lancamento.id === id)
  if (!alvo) return
  colecaoLancamentos.remover(id)
  const restantes = lancamentosDoKpi(kpiId).filter(({ competencia }) => competencia === alvo.competencia)
  refazSeguintes(restantes, ehMenorMelhor(polaridade))
}
