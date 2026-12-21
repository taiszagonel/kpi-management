import { Link } from 'react-router'
import { Cartao, Etiqueta, Totalizador, Totalizadores } from '@/components/design-system'
import { IconeAlvo, IconeQueda } from '@/components/icons'
import { META_FINAL_MINIMA, USUARIO_POC, formatarPeso, type MetaFinal } from '@/features/kpis'
import { TabelaMetaFinal } from './tabela-meta-final'

type Props = { metaFinal: MetaFinal; caminhoPesos: string }

function Situacao({ atingiu }: { atingiu: boolean }) {
  if (atingiu) return <Etiqueta icone={<IconeAlvo size={14} />}>Meta final atingida</Etiqueta>
  return <Etiqueta icone={<IconeQueda size={14} />}>Abaixo de {META_FINAL_MINIMA}%</Etiqueta>
}

function PesosIncompletos({ soma, caminhoPesos }: { soma: number; caminhoPesos: string }) {
  return (
    <p className="text-corpo">
      Os pesos somam {formatarPeso(soma)}. Complete 100% para calcular a meta final.{' '}
      <Link to={caminhoPesos} className="foco-anel underline">Distribuir pesos</Link>
    </p>
  )
}

export function CartaoMetaFinal({ metaFinal, caminhoPesos }: Props) {
  return (
    <Cartao titulo={`Meta final — ${USUARIO_POC}`} nivelTitulo={2}>
      {metaFinal.situacao === 'pesos-incompletos' ? <PesosIncompletos soma={metaFinal.soma} caminhoPesos={caminhoPesos} /> : (
        <div className="flex flex-col gap-6">
          <Totalizadores>
            <Totalizador rotulo="Atingimento ponderado no ano" valor={`${metaFinal.resultado.toLocaleString('pt-BR')}%`} />
            <Situacao atingiu={metaFinal.atingiu} />
          </Totalizadores>
          <TabelaMetaFinal itens={metaFinal.itens} />
        </div>
      )}
    </Cartao>
  )
}
