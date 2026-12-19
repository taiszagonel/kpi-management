import { useId } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { EtiquetasSelecionadas } from './etiqueta-removivel'
import { ListaOpcoesMultipla } from './lista-opcoes-multipla'
import { MensagemCampo } from './mensagem-campo'
import { MolduraCampo } from './moldura-campo'
import type { OpcaoSelecaoDados } from './opcao-selecao'

type PropsCampoSelecaoMultipla = {
  rotulo: string
  opcoes: OpcaoSelecaoDados[]
  valor: string[]
  aoMudar?: (valor: string[]) => void
  orientacao?: string
  ajuda?: string
  erro?: string
  disabled?: boolean
  className?: string
}

export function CampoSelecaoMultipla({ rotulo, opcoes, valor, aoMudar, orientacao, ajuda, erro, disabled, className }: PropsCampoSelecaoMultipla) {
  const id = useId()
  const idMensagem = `${id}-mensagem`
  const alternar = (item: string) => aoMudar?.(valor.includes(item) ? valor.filter((atual) => atual !== item) : [...valor, item])
  const selecionadas = opcoes.filter((opcao) => valor.includes(opcao.valor))
  return (
    <div className={className}>
      <MolduraCampo id={id} rotulo={rotulo} invalido={Boolean(erro)} desabilitado={disabled}>
        <Popover>
          <PopoverTrigger
            id={id}
            disabled={disabled}
            aria-invalid={erro ? true : undefined}
            aria-describedby={erro ?? ajuda ? idMensagem : undefined}
            className="text-corpo text-left w-full outline-none disabled:cursor-not-allowed"
          >
            {valor.length === 0 ? <span className="text-muted-foreground">{orientacao}</span> : `${valor.length} selecionada(s)`}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-(--radix-popover-trigger-width) p-1">
            <ListaOpcoesMultipla opcoes={opcoes} valor={valor} aoAlternar={alternar} />
          </PopoverContent>
        </Popover>
        <EtiquetasSelecionadas opcoes={selecionadas} aoRemover={alternar} />
      </MolduraCampo>
      <MensagemCampo id={idMensagem} ajuda={ajuda} erro={erro} />
    </div>
  )
}
