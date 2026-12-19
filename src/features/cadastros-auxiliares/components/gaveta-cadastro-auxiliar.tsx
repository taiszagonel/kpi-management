import { Botao, Gaveta } from '@/components/design-system'
import type { CadastroAuxiliar, ItemAuxiliar } from '../types/cadastro-auxiliar'
import { FormularioCadastroAuxiliar, ID_FORMULARIO_AUXILIAR } from './formulario-cadastro-auxiliar'

export type ModoGaveta = 'novo' | 'visualizar' | 'editar'

type Props = {
  cadastro: CadastroAuxiliar
  modo: ModoGaveta | null
  item?: ItemAuxiliar
  aoFechar: () => void
  aoSalvar: (texto: string) => void
}

export function GavetaCadastroAuxiliar({ cadastro, modo, item, aoFechar, aoSalvar }: Props) {
  const titulos = {
    novo: cadastro.tituloGaveta,
    visualizar: `Visualizar ${cadastro.nomeItem}`,
    editar: `Editar ${cadastro.nomeItem}`,
  }
  const somenteLeitura = modo === 'visualizar'
  const rodape = somenteLeitura ? (
    <Botao variante="secundario" onClick={aoFechar}>Fechar</Botao>
  ) : (
    <>
      <Botao variante="fantasma" onClick={aoFechar}>Cancelar</Botao>
      <Botao type="submit" form={ID_FORMULARIO_AUXILIAR}>Salvar</Botao>
    </>
  )
  return (
    <Gaveta aberta={modo !== null} aoMudarAberta={(aberta) => !aberta && aoFechar()} titulo={modo ? titulos[modo] : ''} rodape={rodape}>
      {somenteLeitura ? (
        <dl>
          <dt className="text-rotulo text-muted-foreground">{cadastro.rotuloCampo}</dt>
          <dd className="text-corpo mt-1">{item?.texto}</dd>
        </dl>
      ) : (
        <FormularioCadastroAuxiliar rotuloCampo={cadastro.rotuloCampo} textoInicial={item?.texto} aoSalvar={aoSalvar} />
      )}
    </Gaveta>
  )
}
