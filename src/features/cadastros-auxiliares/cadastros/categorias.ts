import { criarCadastroAuxiliar } from '../utils/criar-cadastro-auxiliar'

export const cadastroCategorias = criarCadastroAuxiliar({
  rotuloCampo: 'Nome',
  tituloLista: 'Categorias',
  tituloGaveta: 'Nova categoria',
  nomeItem: 'categoria',
  exemplos: ['Resultado', 'Eficiência', 'Qualidade'],
})
