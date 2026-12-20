import { criarCadastroAuxiliar } from '../utils/criar-cadastro-auxiliar'

export const cadastroUnidades = criarCadastroAuxiliar({
  rotuloCampo: 'Nome',
  tituloLista: 'Unidades de medida',
  tituloGaveta: 'Nova unidade de medida',
  nomeItem: 'unidade de medida',
  exemplos: ['%', 'R$', 'un.', 'dias'],
})
