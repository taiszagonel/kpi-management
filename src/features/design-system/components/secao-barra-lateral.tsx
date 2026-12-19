import type { MouseEvent } from 'react'
import {
  IconeCalendario,
  IconeConfiguracoes,
  IconeMensagem,
  IconeDashboard,
  IconeTarefas,
} from '@/components/icons'
import { BarraLateral } from '@/components/layouts/barra-lateral/barra-lateral'
import type { ItemNavegacao } from '@/components/layouts/barra-lateral/tipos'
import { paths } from '@/config/paths'
import { Secao } from './secao'

const ITENS: ItemNavegacao[] = [
  { id: 'dashboard', rotulo: 'Dashboard', rota: paths.designSystem, icone: IconeDashboard },
  { id: 'mensagens', rotulo: 'Mensagens', rota: '/exemplo/mensagens', icone: IconeMensagem, contador: 120 },
  { id: 'agenda', rotulo: 'Agenda', rota: '/exemplo/agenda', icone: IconeCalendario },
  {
    id: 'tarefas',
    rotulo: 'Tarefas',
    icone: IconeTarefas,
    subitens: [
      { id: 'andamento', rotulo: 'Em andamento', rota: '/exemplo/andamento', cor: 'informacao' },
      { id: 'pausadas', rotulo: 'Pausadas', rota: '/exemplo/pausadas', cor: 'alerta' },
      { id: 'erros', rotulo: 'Erros', rota: '/exemplo/erros', cor: 'destructive', contador: 12 },
      { id: 'concluidas', rotulo: 'Concluídas', rota: '/exemplo/concluidas', cor: 'sucesso' },
    ],
  },
  { id: 'configuracoes', rotulo: 'Configurações', rota: '/exemplo/configuracoes', icone: IconeConfiguracoes },
]

// Os links são só demonstração: não navegam.
function impedirNavegacao(evento: MouseEvent) {
  if (evento.target instanceof Element && evento.target.closest('a')) evento.preventDefault()
}

export function SecaoBarraLateral() {
  return (
    <Secao id="barra-lateral" titulo="Barra lateral">
      <p className="text-corpo text-muted-foreground mb-4">
        Escura nos dois temas. Expandida e recolhida, com item atual, contadores e grupo. No celular, o menu abre numa gaveta.
      </p>
      <div onClickCapture={impedirNavegacao} className="rounded-painel flex h-[30rem] w-fit max-w-full gap-6 overflow-auto">
        <BarraLateral itens={ITENS} recolhida={false} nome="Exemplo expandida" />
        <BarraLateral itens={ITENS} recolhida nome="Exemplo recolhida" />
      </div>
    </Secao>
  )
}
