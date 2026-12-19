type PropsMensagemCampo = {
  id: string
  ajuda?: string
  erro?: string
}

export function MensagemCampo({ id, ajuda, erro }: PropsMensagemCampo) {
  const mensagem = erro ?? ajuda
  if (!mensagem) return null
  return (
    <p id={id} role={erro ? 'alert' : undefined} className={`text-nota mt-1 px-1 ${erro ? 'text-destructive' : 'text-muted-foreground'}`}>
      {mensagem}
    </p>
  )
}
