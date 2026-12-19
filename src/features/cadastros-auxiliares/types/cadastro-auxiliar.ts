import type { ColecaoEmMemoria } from '@/lib/colecao-em-memoria'

export type AcaoLinha = 'visualizar' | 'editar' | 'excluir'

export type ItemAuxiliar = { id: string; texto: string }

/** Configuração de um cadastro auxiliar: a tela e o formulário são os mesmos para todos. */
export type CadastroAuxiliar = {
  rotuloCampo: 'Nome' | 'Descrição'
  tituloLista: string
  tituloGaveta: string
  /** Nome do item no singular e minúsculo; compõe os títulos "Visualizar …" e "Editar …". */
  nomeItem: string
  colecao: ColecaoEmMemoria<ItemAuxiliar>
}
