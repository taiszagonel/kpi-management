import { CampoTexto } from '@/components/design-system'
import { Secao } from './secao'

export function SecaoCampos() {
  return (
    <Secao id="campos" titulo="Campos">
      <p className="text-corpo text-muted-foreground mb-4">
        Campo de texto com o rótulo dentro da borda; o foco destaca a moldura inteira. Ajuda e erro ficam abaixo.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <CampoTexto rotulo="Nome do indicador" placeholder="Ex.: Receita" />
        <CampoTexto rotulo="Valor" defaultValue="500,00" fim={<span className="text-rotulo text-muted-foreground">R$</span>} />
        <CampoTexto rotulo="Com ajuda" ajuda="Use até 40 caracteres." />
        <CampoTexto rotulo="Com erro" defaultValue="abc" erro="Informe um valor válido." />
        <CampoTexto rotulo="Desabilitado" defaultValue="Somente leitura" disabled />
      </div>
    </Secao>
  )
}
