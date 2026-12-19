import { Logo, type VersaoLogo } from '@/components/design-system'
import { Secao } from './secao'

type Item = { versao: VersaoLogo; nome: string; fundo: 'claro' | 'escuro'; transicao: boolean; reduzido?: boolean }

const ITENS: Item[] = [
  { versao: 'preto', nome: 'Preto', fundo: 'claro', transicao: false },
  { versao: 'branco', nome: 'Branco', fundo: 'escuro', transicao: false },
  { versao: 'colorido', nome: 'Colorido (azul)', fundo: 'claro', transicao: true },
  { versao: 'azul', nome: 'Azul', fundo: 'claro', transicao: true },
  { versao: 'negativo-azul', nome: 'Negativo com azul', fundo: 'escuro', transicao: true },
  { versao: 'preto', nome: 'Reduzido preto ("fi")', fundo: 'claro', transicao: false, reduzido: true },
  { versao: 'branco', nome: 'Reduzido branco ("fi")', fundo: 'escuro', transicao: false, reduzido: true },
]

function ItemLogo({ versao, nome, fundo, transicao, reduzido }: Item) {
  const cor = fundo === 'escuro' ? 'bg-secondary' : 'bg-card'
  return (
    <figure className="text-nota">
      <div className={`${cor} rounded-cartao mb-1 flex h-28 items-center justify-center border p-4`}>
        <Logo versao={versao} reduzido={reduzido} className="h-full" />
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
        Use o preto em fundo claro e o branco em fundo escuro. As versões azuis ficam só como referência. O logo reduzido ("fi") aparece na barra lateral recolhida.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {ITENS.map((item) => <ItemLogo key={item.nome} {...item} />)}
      </div>
    </Secao>
  )
}
