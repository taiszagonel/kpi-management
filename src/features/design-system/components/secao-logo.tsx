import { Logo, type VersaoLogo } from '@/components/design-system'
import { Secao } from './secao'

type Item = { versao: VersaoLogo; nome: string; fundo: 'claro' | 'escuro'; transicao: boolean }

const ITENS: Item[] = [
  { versao: 'preto', nome: 'Preto', fundo: 'claro', transicao: false },
  { versao: 'branco', nome: 'Branco', fundo: 'escuro', transicao: false },
  { versao: 'colorido', nome: 'Colorido (azul)', fundo: 'claro', transicao: true },
  { versao: 'azul', nome: 'Azul', fundo: 'claro', transicao: true },
  { versao: 'negativo-azul', nome: 'Negativo com azul', fundo: 'escuro', transicao: true },
]

function ItemLogo({ versao, nome, fundo, transicao }: Item) {
  const cor = fundo === 'escuro' ? 'bg-secondary' : 'bg-card'
  return (
    <figure className="text-nota">
      <div className={`${cor} rounded-cartao mb-1 flex h-28 items-center justify-center border p-4`}>
        <Logo versao={versao} className="h-full" />
      </div>
      <figcaption>
        {nome}
        {transicao && <> · <span className="text-muted-foreground">Em transição</span></>}
      </figcaption>
    </figure>
  )
}

export function SecaoLogo() {
  return (
    <Secao id="logo" titulo="Logo">
      <p className="text-corpo text-muted-foreground mb-4">
        Use o preto em fundo claro e o branco em fundo escuro. As versões azuis ficam só como referência.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {ITENS.map((item) => <ItemLogo key={item.versao} {...item} />)}
      </div>
    </Secao>
  )
}
