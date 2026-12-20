import { Botao } from '@/components/design-system'
import { IconeTemaClaro, IconeTemaEscuro } from '@/components/icons'

type PropsControles = { cenarios: { id: string; nome: string }[]; cenario: string; escuro: boolean; aoTrocarCenario: (id: string) => void; aoAlternarTema: () => void }

export function ControlesSandbox({ cenarios, cenario, escuro, aoTrocarCenario, aoAlternarTema }: PropsControles) {
  const IconeTema = escuro ? IconeTemaClaro : IconeTemaEscuro
  return (
    <div className="my-6 flex flex-wrap items-center justify-between gap-3">
      <div role="group" aria-label="Dados de exemplo" className="flex flex-wrap gap-1">
        {cenarios.map(({ id, nome }) => (
          <Botao key={id} tamanho="pequeno" variante={id === cenario ? 'secundario' : 'fantasma'} aria-pressed={id === cenario}
            onClick={() => aoTrocarCenario(id)}>{nome}</Botao>
        ))}
      </div>
      <Botao tamanho="pequeno" variante="fantasma" onClick={aoAlternarTema}>
        <IconeTema aria-hidden />{escuro ? 'Ver no tema claro' : 'Ver no tema escuro'}
      </Botao>
    </div>
  )
}
