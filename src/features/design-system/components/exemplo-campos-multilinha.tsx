import { useState } from 'react'
import { CampoAreaTexto, CampoSelecaoMultipla } from '@/components/design-system'

const KPIS = [
  { valor: 'receita', rotulo: 'Receita líquida' },
  { valor: 'margem', rotulo: 'Margem bruta' },
  { valor: 'churn', rotulo: 'Churn' },
]

export function ExemploCamposMultilinha() {
  const [relacionados, definirRelacionados] = useState<string[]>(['receita'])
  return (
    <>
      <CampoAreaTexto rotulo="Descrição" placeholder="Explique o indicador" ajuda="Texto de várias linhas." />
      <CampoAreaTexto rotulo="Área de texto com erro" defaultValue="..." erro="Informe a descrição." />
      <CampoSelecaoMultipla rotulo="KPIs relacionados" orientacao="Selecione" opcoes={KPIS} valor={relacionados} aoMudar={definirRelacionados} />
      <CampoSelecaoMultipla rotulo="Seleção múltipla com erro" erro="Escolha ao menos um." opcoes={KPIS} valor={[]} />
    </>
  )
}
