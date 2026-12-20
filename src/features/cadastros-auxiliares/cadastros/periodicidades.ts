import { criarCadastroAuxiliar } from '../utils/criar-cadastro-auxiliar'

export const cadastroPeriodicidades = criarCadastroAuxiliar({
  rotuloCampo: 'Descrição',
  tituloLista: 'Periodicidades',
  tituloGaveta: 'Nova periodicidade',
  nomeItem: 'periodicidade',
  exemplos: ['Mensal', 'Trimestral', 'Semestral', 'Anual'],
})
