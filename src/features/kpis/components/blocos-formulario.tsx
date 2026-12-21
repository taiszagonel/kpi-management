import { useFormContext, useWatch } from 'react-hook-form'
import { CampoAreaTexto, CampoTexto } from '@/components/design-system'
import type { KpiFormulario } from '../schemas/kpi-schema'
import { CONSOLIDACOES, PERIODICIDADES, POLARIDADES, STATUS_KPI } from '../types/kpi'
import { NOME_PERIODO } from '../utils/periodo'
import { CampoSelecaoFormulario } from './campos-formulario'
import { Bloco } from './bloco'
import { useOpcoesAuxiliares } from './use-opcoes-auxiliares'

const comoOpcoes = (valores: readonly string[]) => valores.map((valor) => ({ valor, rotulo: valor }))
const OPCOES_POLARIDADE = comoOpcoes(POLARIDADES)
const OPCOES_CONSOLIDACAO = comoOpcoes(CONSOLIDACOES)
const OPCOES_PERIODICIDADE = comoOpcoes(PERIODICIDADES)
const AJUDA_META_SEM_PERIODICIDADE = 'Opcional. A meta vale para cada período da periodicidade.'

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
  const { unidades } = useOpcoesAuxiliares()
  const periodicidade = useWatch<KpiFormulario, 'periodicidade'>({ name: 'periodicidade' })
  const ajudaMeta = periodicidade ? `Opcional. Meta para cada ${NOME_PERIODO[periodicidade]}.` : AJUDA_META_SEM_PERIODICIDADE
  return (
    <Bloco titulo="Medição">
      <CampoSelecaoFormulario nome="unidade" rotulo="Unidade de medida" opcoes={unidades} />
      <CampoSelecaoFormulario nome="polaridade" rotulo="Polaridade" opcoes={OPCOES_POLARIDADE} />
      <CampoSelecaoFormulario nome="consolidacao" rotulo="Método de consolidação" opcoes={OPCOES_CONSOLIDACAO} />
      <CampoSelecaoFormulario nome="periodicidade" rotulo="Periodicidade" opcoes={OPCOES_PERIODICIDADE} />
      <CampoTexto rotulo="Meta" type="number" step="any" ajuda={ajudaMeta} {...campo('meta')} />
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
      <CampoTexto rotulo="Peso (%)" type="number" step="any" min={0} max={100} ajuda="Opcional. Peso do KPI na meta final." {...campo('peso')} />
      <CampoSelecaoFormulario nome="status" rotulo="Status" opcoes={STATUS_KPI.map((status) => ({ valor: status, rotulo: status }))} />
      <CampoTexto rotulo="Versão" value="1" readOnly />
    </Bloco>
  )
}
