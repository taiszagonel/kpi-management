import { IconeCadastros, IconeCategorias, IconeDashboard, IconeDesignSystem, IconeKpis, IconeMetodosConsolidacao, IconePeriodicidades, IconePolaridades, IconeUnidades } from '@/components/icons'
import { paths } from '@/config/paths'
import type { ItemNavegacao } from './barra-lateral/tipos'

export function criarItensMenu({ exibirDesignSystem }: { exibirDesignSystem: boolean }): ItemNavegacao[] {
  const inicio: ItemNavegacao = { id: 'dashboard', rotulo: 'Dashboard', rota: paths.inicio, icone: IconeDashboard }
  const cadastros: ItemNavegacao = {
    id: 'cadastros',
    rotulo: 'Cadastros',
    icone: IconeCadastros,
    subitens: [
      { id: 'kpis', rotulo: 'KPIs', rota: paths.kpis, icone: IconeKpis },
      { id: 'unidades', rotulo: 'Unidades', rota: paths.unidades, icone: IconeUnidades },
      { id: 'periodicidades', rotulo: 'Periodicidades', rota: paths.periodicidades, icone: IconePeriodicidades },
      { id: 'categorias', rotulo: 'Categorias', rota: paths.categorias, icone: IconeCategorias },
      { id: 'polaridades', rotulo: 'Polaridades', rota: paths.polaridades, icone: IconePolaridades },
      { id: 'metodos-consolidacao', rotulo: 'Métodos de consolidação', rota: paths.metodosConsolidacao, icone: IconeMetodosConsolidacao },
    ],
  }
  const designSystem: ItemNavegacao = { id: 'design-system', rotulo: 'Design system', rota: paths.designSystem, icone: IconeDesignSystem }
  return exibirDesignSystem ? [inicio, cadastros, designSystem] : [inicio, cadastros]
}
