import { Link } from 'react-router'
import { Botao, Logo } from '@/components/design-system'
import { IconeExpandirBarra, IconeRecolherBarra } from '@/components/icons'
import { paths } from '@/config/paths'
import { cn } from '@/lib/utils'

type PropsTopo = { recolhida: boolean; aoAlternar?: () => void }

export function TopoBarra({ recolhida, aoAlternar }: PropsTopo) {
  const Icone = recolhida ? IconeExpandirBarra : IconeRecolherBarra
  return (
    <div className={cn('flex items-center gap-2', recolhida ? 'flex-col' : 'justify-between')}>
      <Link to={paths.inicio} className="foco-anel inline-block p-1">
        <Logo fundo="escuro" reduzido={recolhida} className="h-8" />
      </Link>
      {aoAlternar && (
        <Botao
          variante="fantasma"
          tamanho="icone"
          aria-label={recolhida ? 'Expandir menu' : 'Recolher menu'}
          onClick={aoAlternar}
          className="text-sidebar-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          <Icone aria-hidden />
        </Botao>
      )}
    </div>
  )
}
