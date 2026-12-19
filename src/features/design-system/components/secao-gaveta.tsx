import { ExemploGavetaDetalhes } from './exemplo-gaveta-detalhes'
import { ExemploGavetaFormulario } from './exemplo-gaveta-formulario'
import { Secao } from './secao'

export function SecaoGaveta() {
  return (
    <Secao id="gaveta" titulo="Gaveta">
      <p className="text-corpo text-muted-foreground mb-4">
        Painel lateral para detalhes, filtros e formulários curtos. Flutua à direita no computador e ocupa a tela toda no celular.
        Fecha com Esc, clique fora ou o botão Fechar; o corpo rola e o cabeçalho e o rodapé ficam fixos.
      </p>
      <div className="flex flex-wrap gap-3">
        <ExemploGavetaDetalhes />
        <ExemploGavetaFormulario />
      </div>
    </Secao>
  )
}
