import { criarCadastroAuxiliar } from '../utils/criar-cadastro-auxiliar'

export const cadastroMetodosConsolidacao = criarCadastroAuxiliar({
  rotuloCampo: 'Descrição',
  tituloLista: 'Métodos de consolidação',
  tituloGaveta: 'Novo método de consolidação',
  nomeItem: 'método de consolidação',
  exemplos: ['Soma', 'Média', 'Último valor'],
})
