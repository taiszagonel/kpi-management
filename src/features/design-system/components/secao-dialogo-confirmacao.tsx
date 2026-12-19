import { ExemploDialogoConfirmacao } from './exemplo-dialogo-confirmacao'
import { Secao } from './secao'

export function SecaoDialogoConfirmacao() {
  return (
    <Secao id="dialogo-confirmacao" titulo="Diálogo de confirmação">
      <p className="text-corpo text-muted-foreground mb-4">
        Confirma ações destrutivas, como excluir. O foco inicia em Cancelar; Esc e Cancelar fecham sem confirmar.
      </p>
      <div className="flex flex-wrap gap-3"><ExemploDialogoConfirmacao /></div>
    </Secao>
  )
}
