import { IconeFechar } from '@/components/icons'

type PropsEtiquetaRemovivel = { rotulo: string; aoRemover: () => void }

export function EtiquetaRemovivel({ rotulo, aoRemover }: PropsEtiquetaRemovivel) {
  return (
    <span className="text-rotulo bg-card border-border rounded-controle inline-flex items-center gap-1 border py-0.5 pr-1 pl-2">
      {rotulo}
      <button type="button" aria-label={`Remover ${rotulo}`} onClick={aoRemover} className="text-muted-foreground hover:text-foreground rounded-controle">
        <IconeFechar aria-hidden className="size-3.5" />
      </button>
    </span>
  )
}

type PropsEtiquetasSelecionadas = { opcoes: { valor: string; rotulo: string }[]; aoRemover: (valor: string) => void }

export function EtiquetasSelecionadas({ opcoes, aoRemover }: PropsEtiquetasSelecionadas) {
  return (
    <div className="mt-1 flex flex-wrap gap-1.5 empty:hidden">
      {opcoes.map((opcao) => (
        <EtiquetaRemovivel key={opcao.valor} rotulo={opcao.rotulo} aoRemover={() => aoRemover(opcao.valor)} />
      ))}
    </div>
  )
}
