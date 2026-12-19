import { useState } from 'react'
import { Botao, Cartao, DialogoConfirmacao, Tabela } from '@/components/design-system'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import type { AcaoLinha, CadastroAuxiliar as Cadastro, ItemAuxiliar } from '../types/cadastro-auxiliar'
import { AcoesLinhaAuxiliar } from './acoes-linha-auxiliar'
import { GavetaCadastroAuxiliar, type ModoGaveta } from './gaveta-cadastro-auxiliar'

type Estado = { modo: ModoGaveta | 'excluir'; item?: ItemAuxiliar }

export function CadastroAuxiliar({ cadastro }: { cadastro: Cadastro }) {
  const itens = useColecaoEmMemoria(cadastro.colecao)
  const [estado, definirEstado] = useState<Estado | null>(null)
  const fechar = () => definirEstado(null)
  const salvar = (texto: string) => {
    if (estado?.item) cadastro.colecao.atualizar(estado.item.id, { texto })
    else cadastro.colecao.adicionar({ id: crypto.randomUUID(), texto })
    fechar()
  }
  const escolher = (acao: AcaoLinha, item: ItemAuxiliar) => definirEstado({ modo: acao, item })
  const modoGaveta = estado && estado.modo !== 'excluir' ? estado.modo : null
  return (
    <>
      <Cartao titulo={cadastro.tituloLista} acoes={<Botao onClick={() => definirEstado({ modo: 'novo' })}>Novo cadastro</Botao>}>
        <Tabela<ItemAuxiliar>
          legenda={cadastro.tituloLista}
          colunas={[{ id: 'texto', cabecalho: cadastro.rotuloCampo, celula: (item) => item.texto, valorOrdenacao: (item) => item.texto }]}
          linhas={[...itens]}
          chaveLinha={(item) => item.id}
          acaoLinha={(item) => <AcoesLinhaAuxiliar item={item} aoEscolher={escolher} />}
          mensagemVazia="Nenhum registro cadastrado ainda."
        />
      </Cartao>
      <GavetaCadastroAuxiliar cadastro={cadastro} modo={modoGaveta} item={estado?.item} aoFechar={fechar} aoSalvar={salvar} />
      <DialogoConfirmacao
        aberto={estado?.modo === 'excluir'}
        aoMudarAberto={(aberto) => !aberto && fechar()}
        titulo={`Excluir ${estado?.item?.texto}?`}
        descricao={`O registro "${estado?.item?.texto}" será removido de ${cadastro.tituloLista.toLowerCase()}. Esta ação não pode ser desfeita.`}
        rotuloConfirmar="Excluir"
        aoConfirmar={() => estado?.item && cadastro.colecao.remover(estado.item.id)}
      />
    </>
  )
}
