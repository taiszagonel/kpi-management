import { Botao, Dica } from '@/components/design-system'
import { IconeEditar, IconeExcluir, IconeVisualizar } from '@/components/icons'
import type { AcaoLinha, ItemAuxiliar } from '../types/cadastro-auxiliar'

const ACOES = [
  { acao: 'visualizar', rotulo: 'Visualizar', Icone: IconeVisualizar },
  { acao: 'editar', rotulo: 'Editar', Icone: IconeEditar },
  { acao: 'excluir', rotulo: 'Excluir', Icone: IconeExcluir },
] as const

type Props = { item: ItemAuxiliar; aoEscolher: (acao: AcaoLinha, item: ItemAuxiliar) => void }

export function AcoesLinhaAuxiliar({ item, aoEscolher }: Props) {
  return (
    <div className="flex justify-end gap-1">
      {ACOES.map(({ acao, rotulo, Icone }) => (
        <Dica key={acao} rotulo={rotulo}>
          <Botao variante="fantasma" tamanho="icone" aria-label={`${rotulo} ${item.texto}`} onClick={() => aoEscolher(acao, item)}>
            <Icone aria-hidden />
          </Botao>
        </Dica>
      ))}
    </div>
  )
}
