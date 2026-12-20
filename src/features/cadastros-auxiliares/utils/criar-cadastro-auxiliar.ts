import { criarColecaoEmMemoria } from '@/lib/colecao-em-memoria'
import type { CadastroAuxiliar } from '../types/cadastro-auxiliar'

type Definicao = Omit<CadastroAuxiliar, 'colecao'> & { exemplos: string[] }

export function criarCadastroAuxiliar({ exemplos, ...definicao }: Definicao): CadastroAuxiliar {
  const iniciais = exemplos.map((texto, indice) => ({ id: `exemplo-${indice + 1}`, texto }))
  return { ...definicao, colecao: criarColecaoEmMemoria(iniciais, `auxiliar-${definicao.nomeItem}`) }
}
