import { colecaoLancamentos } from '../data/colecao-lancamentos'

const PRECISAO = 1e6

export const arredondar = (valor: number) => Math.round(valor * PRECISAO) / PRECISAO

type Mudanca = { kpiId: string; anterior: number; novo: number }

/** Grava o lançamento da mudança do realizado; sem mudança, não grava. */
export function registrarMudanca({ kpiId, anterior, novo }: Mudanca, observacao: string) {
  if (anterior === novo) return
  colecaoLancamentos.adicionar({
    id: crypto.randomUUID(), kpiId, data: new Date().toISOString(),
    anterior, variacao: arredondar(novo - anterior), novo, observacao,
  })
}

export function removerLancamentos(kpiId: string) {
  colecaoLancamentos.listar().filter((lancamento) => lancamento.kpiId === kpiId).forEach(({ id }) => colecaoLancamentos.remover(id))
}
