import { useId } from 'react'
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MensagemCampo } from './mensagem-campo'
import { MolduraCampo } from './moldura-campo'
import { OpcaoSelecao, type OpcaoSelecaoDados } from './opcao-selecao'

type PropsCampoSelecao = {
  rotulo: string
  opcoes: OpcaoSelecaoDados[]
  valor?: string
  aoMudar?: (valor: string) => void
  orientacao?: string
  ajuda?: string
  erro?: string
  disabled?: boolean
  className?: string
}

const CLASSE_GATILHO =
  'text-corpo h-auto w-full border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 dark:bg-transparent dark:hover:bg-transparent'

const CLASSE_LISTA = 'max-h-[min(15rem,var(--radix-select-content-available-height))]'

export function CampoSelecao({ rotulo, opcoes, valor, aoMudar, orientacao, ajuda, erro, disabled, className }: PropsCampoSelecao) {
  const id = useId()
  const idMensagem = `${id}-mensagem`
  return (
    <div className={className}>
      <MolduraCampo id={id} rotulo={rotulo} invalido={Boolean(erro)} desabilitado={disabled}>
        <Select value={valor} onValueChange={aoMudar} disabled={disabled}>
          <SelectTrigger
            id={id}
            className={CLASSE_GATILHO}
            aria-invalid={erro ? true : undefined}
            aria-describedby={erro ?? ajuda ? idMensagem : undefined}
          >
            <SelectValue placeholder={orientacao} />
          </SelectTrigger>
          <SelectContent position="popper" className={CLASSE_LISTA}>
            {opcoes.map((opcao) => (
              <OpcaoSelecao key={opcao.valor} {...opcao} />
            ))}
          </SelectContent>
        </Select>
      </MolduraCampo>
      <MensagemCampo id={idMensagem} ajuda={ajuda} erro={erro} />
    </div>
  )
}
