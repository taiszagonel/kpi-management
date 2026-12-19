import { IconeDesignSystem, IconeDashboard } from '@/components/icons'
import { paths } from '@/config/paths'
import type { ItemNavegacao } from './barra-lateral/tipos'

export function criarItensMenu({ exibirDesignSystem }: { exibirDesignSystem: boolean }): ItemNavegacao[] {
  const inicio: ItemNavegacao = { id: 'dashboard', rotulo: 'Dashboard', rota: paths.inicio, icone: IconeDashboard }
  const designSystem: ItemNavegacao = { id: 'design-system', rotulo: 'Design system', rota: paths.designSystem, icone: IconeDesignSystem }
  return exibirDesignSystem ? [inicio, designSystem] : [inicio]
}
