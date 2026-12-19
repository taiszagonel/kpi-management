import { useState } from 'react'
import { Botao, Gaveta } from '@/components/design-system'
import { IconeKpis } from '@/components/icons'

const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

export function ExemploGavetaDetalhes() {
  const [aberta, definirAberta] = useState(false)
  return (
    <>
      <Botao variante="secundario" onClick={() => definirAberta(true)}>Abrir detalhes do KPI</Botao>
      <Gaveta
        aberta={aberta}
        aoMudarAberta={definirAberta}
        titulo="Taxa de conversão"
        descricao="Indicador mensal da área comercial."
        icone={<IconeKpis aria-hidden />}
        rodape={<Botao variante="secundario" onClick={() => definirAberta(false)}>Fechar</Botao>}
      >
        <h3 className="text-titulo-cartao mb-3">Histórico de 2026</h3>
        <ul className="divide-y">
          {MESES.map((mes, i) => (
            <li key={mes} className="text-corpo flex justify-between py-3">
              <span className="text-muted-foreground">{mes}</span>
              <span className="tabular-nums">{(18 + i * 0.7).toFixed(1).replace('.', ',')}%</span>
            </li>
          ))}
        </ul>
      </Gaveta>
    </>
  )
}
