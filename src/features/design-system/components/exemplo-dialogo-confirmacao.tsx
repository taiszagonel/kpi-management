import { useState } from 'react'
import { Botao, DialogoConfirmacao } from '@/components/design-system'

export function ExemploDialogoConfirmacao() {
  const [aberto, definirAberto] = useState(false)
  const [excluido, definirExcluido] = useState(false)
  return (
    <>
      <Botao variante="destrutivo" onClick={() => definirAberto(true)}>Excluir KPI</Botao>
      {excluido && <span role="status" className="text-nota text-muted-foreground self-center">KPI excluído (exemplo).</span>}
      <DialogoConfirmacao
        aberto={aberto}
        aoMudarAberto={definirAberto}
        titulo="Excluir Taxa de conversão?"
        descricao="Esta ação não pode ser desfeita."
        rotuloConfirmar="Excluir"
        aoConfirmar={() => definirExcluido(true)}
      />
    </>
  )
}
