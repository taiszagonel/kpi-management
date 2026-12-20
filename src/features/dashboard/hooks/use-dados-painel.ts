import { cadastroCategorias, type ConfiguracaoCadastroAuxiliar } from '@/features/cadastros-auxiliares'
import { PERIODICIDADES, useKpisApurados } from '@/features/kpis'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { filtrarAtivos } from '../utils/filtrar-ativos'

const useNomes = (cadastro: ConfiguracaoCadastroAuxiliar) => useColecaoEmMemoria(cadastro.colecao).map((item) => item.texto)

/** KPIs ativos com o realizado do período atual, a ordem do cadastro de categorias e a lista fixa de periodicidades, que definem cores, ícones e a ordem dos grupos. */
export function useDadosPainel() {
  const ativos = filtrarAtivos(useKpisApurados())
  return { ativos, categorias: useNomes(cadastroCategorias), periodicidades: PERIODICIDADES }
}
