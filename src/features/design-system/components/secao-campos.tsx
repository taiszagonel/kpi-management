import { CampoSelecao, CampoTexto } from '@/components/design-system'
import { ExemploCamposMultilinha } from './exemplo-campos-multilinha'
import { Secao } from './secao'

const PERIODOS = [
  { valor: 'mensal', rotulo: 'Mensal' },
  { valor: 'trimestral', rotulo: 'Trimestral' },
  { valor: 'anual', rotulo: 'Anual' },
  { valor: 'diario', rotulo: 'Diário (indisponível)', desabilitada: true },
]

export function SecaoCampos() {
  return (
    <Secao id="campos" titulo="Campos">
      <p className="text-corpo text-muted-foreground mb-4">
        Campo de texto, área de texto, select e seleção múltipla com o rótulo dentro da borda; o foco destaca a moldura inteira. Ajuda e erro ficam abaixo.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <CampoTexto rotulo="Nome do indicador" placeholder="Ex.: Receita" />
        <CampoTexto rotulo="Valor" defaultValue="500,00" fim={<span className="text-rotulo text-muted-foreground">R$</span>} />
        <CampoTexto rotulo="Com ajuda" ajuda="Use até 40 caracteres." />
        <CampoTexto rotulo="Com erro" defaultValue="abc" erro="Informe um valor válido." />
        <CampoTexto rotulo="Desabilitado" defaultValue="Somente leitura" disabled />
        <CampoSelecao rotulo="Período" orientacao="Selecione" opcoes={PERIODOS} />
        <CampoSelecao rotulo="Período escolhido" valor="mensal" opcoes={PERIODOS} />
        <CampoSelecao rotulo="Select com erro" erro="Escolha um período." opcoes={PERIODOS} />
        <CampoSelecao rotulo="Select desabilitado" valor="anual" opcoes={PERIODOS} disabled />
        <ExemploCamposMultilinha />
      </div>
    </Secao>
  )
}
