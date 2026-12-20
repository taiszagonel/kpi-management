import { cadastroCategorias, cadastroPeriodicidades, type ConfiguracaoCadastroAuxiliar } from '@/features/cadastros-auxiliares'
import { useKpis } from '@/features/kpis'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { filtrarAtivos } from '../utils/filtrar-ativos'

const useNomes = (cadastro: ConfiguracaoCadastroAuxiliar) => useColecaoEmMemoria(cadastro.colecao).map((item) => item.texto)

/** KPIs ativos e a ordem dos cadastros de categoria e periodicidade, que define cores, ícones e a ordem dos grupos. */
export function useDadosPainel() {
  const ativos = filtrarAtivos(useKpis())
  return { ativos, categorias: useNomes(cadastroCategorias), periodicidades: useNomes(cadastroPeriodicidades) }
}
