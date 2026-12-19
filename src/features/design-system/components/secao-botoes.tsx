import { Botao } from '@/components/design-system'
import { Secao } from './secao'

const VARIANTES = [
  { variante: 'primario', nome: 'Primário' },
  { variante: 'secundario', nome: 'Secundário' },
  { variante: 'destrutivo', nome: 'Destrutivo' },
] as const

const TAMANHOS = [
  { tamanho: 'pequeno', nome: 'pequeno' },
  { tamanho: 'medio', nome: 'médio' },
  { tamanho: 'grande', nome: 'grande' },
] as const

const FOCO_FIXO = 'ring-2 ring-ring ring-offset-2 ring-offset-background'

export function SecaoBotoes() {
  return (
    <Secao id="botoes" titulo="Botões">
      <div className="grid gap-4">
        {VARIANTES.map(({ variante, nome }) => (
          <div key={variante} className="flex flex-wrap items-center gap-3">
            {TAMANHOS.map(({ tamanho, nome: tamanhoNome }) => (
              <Botao key={tamanho} variante={variante} tamanho={tamanho}>{`${nome} ${tamanhoNome}`}</Botao>
            ))}
            <Botao variante={variante} disabled>{`${nome} desabilitado`}</Botao>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <Botao className={FOCO_FIXO}>Primário com foco</Botao>
          <p className="text-nota text-muted-foreground">Use Tab para ver o foco real.</p>
        </div>
      </div>
    </Secao>
  )
}
