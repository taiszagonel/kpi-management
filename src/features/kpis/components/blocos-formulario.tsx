import { useFormContext } from 'react-hook-form'
import { CampoAreaTexto, CampoTexto } from '@/components/design-system'
import type { KpiFormulario } from '../schemas/kpi-schema'
import { POLARIDADES, STATUS_KPI } from '../types/kpi'
import { CampoSelecaoFormulario } from './campos-formulario'
import { Bloco } from './bloco'
import { useOpcoesAuxiliares } from './use-opcoes-auxiliares'

const OPCOES_POLARIDADE = POLARIDADES.map((polaridade) => ({ valor: polaridade, rotulo: polaridade }))

function useCampo() {
  const { register, formState } = useFormContext<KpiFormulario>()
  return (nome: keyof KpiFormulario) => ({ ...register(nome), erro: formState.errors[nome]?.message })
}

export function BlocoIdentificacao() {
  const campo = useCampo()
  const { categorias } = useOpcoesAuxiliares()
  return (
    <Bloco titulo="Identificação">
      <CampoTexto rotulo="Código" placeholder="Ex.: F-01" {...campo('codigo')} />
      <CampoTexto rotulo="Nome" {...campo('nome')} />
      <CampoAreaTexto rotulo="Descrição" className="sm:col-span-2" {...campo('descricao')} />
      <CampoSelecaoFormulario nome="categoria" rotulo="Categoria" opcoes={categorias} />
      <CampoTexto rotulo="Objetivo estratégico" {...campo('objetivo')} />
    </Bloco>
  )
}

export function BlocoMedicao() {
  const campo = useCampo()
  const { unidades, consolidacoes, periodicidades } = useOpcoesAuxiliares()
  return (
    <Bloco titulo="Medição">
      <CampoSelecaoFormulario nome="unidade" rotulo="Unidade de medida" opcoes={unidades} />
      <CampoSelecaoFormulario nome="polaridade" rotulo="Polaridade" opcoes={OPCOES_POLARIDADE} />
      <CampoSelecaoFormulario nome="consolidacao" rotulo="Método de consolidação" opcoes={consolidacoes} />
      <CampoSelecaoFormulario nome="periodicidade" rotulo="Periodicidade" opcoes={periodicidades} />
      <CampoTexto rotulo="Meta" type="number" step="any" {...campo('meta')} />
      <CampoTexto rotulo="Realizado" type="number" step="any" {...campo('realizado')} />
      <CampoTexto rotulo="Defasagem esperada" type="number" min={0} ajuda="Opcional." {...campo('defasagem')} />
    </Bloco>
  )
}

export function BlocoGestao() {
  const campo = useCampo()
  return (
    <Bloco titulo="Gestão">
      <CampoTexto rotulo="Responsável pela apuração" {...campo('responsavel')} />
      <CampoTexto rotulo="Início da vigência" type="date" {...campo('vigencia')} />
      <CampoSelecaoFormulario nome="status" rotulo="Status" opcoes={STATUS_KPI.map((status) => ({ valor: status, rotulo: status }))} />
      <CampoTexto rotulo="Versão" value="1" readOnly />
    </Bloco>
  )
}
