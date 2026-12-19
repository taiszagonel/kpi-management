import { criarCadastroAuxiliar } from '../utils/criar-cadastro-auxiliar'

export const cadastroPolaridades = criarCadastroAuxiliar({
  rotuloCampo: 'Descrição',
  tituloLista: 'Polaridades',
  tituloGaveta: 'Nova polaridade',
  nomeItem: 'polaridade',
  exemplos: ['Quanto mais, melhor', 'Quanto menos, melhor'],
})
