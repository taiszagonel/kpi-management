import { Botao, Gaveta } from '@/components/design-system'
import { colecaoKpis } from '../data/colecao-kpis'
import { useKpis } from '../hooks/use-kpis'
import { aceitaPeso, formatarPeso } from '../utils/pesos'
import { CamposPesos } from './campos-pesos'
import { usePesosEditados } from './use-pesos-editados'

type Props = { aberta: boolean; aoFechar: () => void }

export function DistribuirPesos({ aberta, aoFechar }: Props) {
  const kpis = useKpis().filter(aceitaPeso)
  const { textos, pesos, total, valido, editar, descartar } = usePesosEditados(kpis)
  const fechar = () => {
    descartar()
    aoFechar()
  }
  const salvar = () => {
    kpis.forEach((kpi, indice) => colecaoKpis.atualizar(kpi.id, { peso: Number(pesos[indice]) }))
    fechar()
  }
  const rodape = (
    <>
      <Botao variante="fantasma" onClick={fechar}>Cancelar</Botao>
      <Botao disabled={!valido} onClick={salvar}>Salvar</Botao>
    </>
  )
  return (
    <Gaveta aberta={aberta} aoMudarAberta={(nova) => !nova && fechar()} titulo="Distribuir pesos" descricao="Os pesos dos KPIs ativos, com meta, devem somar 100%." rodape={rodape}>
      <div className="space-y-4">
        <CamposPesos kpis={kpis} textos={textos} pesos={pesos} aoEditar={editar} />
        <p className="text-corpo font-semibold" aria-live="polite">Total: {formatarPeso(total)}</p>
      </div>
    </Gaveta>
  )
}
