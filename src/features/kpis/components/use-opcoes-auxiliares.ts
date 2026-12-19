import {
  cadastroCategorias,
  cadastroMetodosConsolidacao,
  cadastroPeriodicidades,
  cadastroPolaridades,
  cadastroUnidades,
  type ConfiguracaoCadastroAuxiliar,
} from '@/features/cadastros-auxiliares'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'

function useOpcoes(cadastro: ConfiguracaoCadastroAuxiliar) {
  return useColecaoEmMemoria(cadastro.colecao).map((item) => ({ valor: item.texto, rotulo: item.texto }))
}

export function useOpcoesAuxiliares() {
  return {
    categorias: useOpcoes(cadastroCategorias),
    unidades: useOpcoes(cadastroUnidades),
    polaridades: useOpcoes(cadastroPolaridades),
    consolidacoes: useOpcoes(cadastroMetodosConsolidacao),
    periodicidades: useOpcoes(cadastroPeriodicidades),
  }
}
