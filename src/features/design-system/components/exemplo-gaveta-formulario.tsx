import { useState } from 'react'
import { Botao, CampoSelecao, CampoTexto, Gaveta } from '@/components/design-system'
import { IconeKpis } from '@/components/icons'

const PERIODICIDADES = [
  { valor: 'mensal', rotulo: 'Mensal' },
  { valor: 'trimestral', rotulo: 'Trimestral' },
  { valor: 'anual', rotulo: 'Anual' },
]

export function ExemploGavetaFormulario() {
  const [aberta, definirAberta] = useState(false)
  const fechar = () => definirAberta(false)
  const rodape = (
    <>
      <Botao variante="fantasma" onClick={fechar}>Cancelar</Botao>
      <Botao onClick={fechar}>Salvar</Botao>
    </>
  )
  return (
    <>
      <Botao onClick={() => definirAberta(true)}>Abrir formulário</Botao>
      <Gaveta aberta={aberta} aoMudarAberta={definirAberta} titulo="Novo KPI" descricao="Dados fictícios: nada é enviado." icone={<IconeKpis aria-hidden />} tamanho="grande" rodape={rodape}>
        <div className="grid gap-4">
          <CampoTexto rotulo="Nome" placeholder="Ex.: Taxa de conversão" />
          <CampoSelecao rotulo="Periodicidade" orientacao="Selecione" opcoes={PERIODICIDADES} />
        </div>
      </Gaveta>
    </>
  )
}
