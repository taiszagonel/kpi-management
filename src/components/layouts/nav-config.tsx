import { IconeCadastros, IconeCategorias, IconeDashboard, IconeKpis, IconeUnidades } from '@/components/icons'
import { paths } from '@/config/paths'
import type { ItemNavegacao } from './barra-lateral/tipos'

export function criarItensMenu(): ItemNavegacao[] {
  const inicio: ItemNavegacao = { id: 'dashboard', rotulo: 'Dashboard', rota: paths.inicio, icone: IconeDashboard }
  const kpis: ItemNavegacao = { id: 'kpis', rotulo: 'KPIs', rota: paths.kpis, icone: IconeKpis }
  const cadastros: ItemNavegacao = {
    id: 'cadastros',
    rotulo: 'Cadastros',
    icone: IconeCadastros,
    subitens: [
      { id: 'unidades', rotulo: 'Unidades', rota: paths.unidades, icone: IconeUnidades },
      { id: 'categorias', rotulo: 'Categorias', rota: paths.categorias, icone: IconeCategorias },
    ],
  }
  return [inicio, kpis, cadastros]
}
