import type { RouteObject } from 'react-router'
import { paths } from '@/config/paths'
import { InicioRoute } from './routes/inicio'
import { KpisRoute } from './routes/kpis'
import { NaoEncontradaRoute } from './routes/nao-encontrada'
import { PeriodicidadesRoute } from './routes/periodicidades'
import { UnidadesRoute } from './routes/unidades'

export type OpcoesRotas = { exibirDesignSystem: boolean }

const rotaDesignSystem: RouteObject = {
  path: paths.designSystem,
  HydrateFallback: () => null,
  lazy: async () => {
    const { DesignSystemRoute } = await import('./routes/design-system')
    return { Component: DesignSystemRoute }
  },
}

export function criarRotasPublicas({ exibirDesignSystem }: OpcoesRotas): RouteObject[] {
  return [
    { path: paths.inicio, element: <InicioRoute /> },
    { path: paths.kpis, element: <KpisRoute /> },
    { path: paths.unidades, element: <UnidadesRoute /> },
    { path: paths.periodicidades, element: <PeriodicidadesRoute /> },
    ...(exibirDesignSystem ? [rotaDesignSystem] : []),
    { path: '*', element: <NaoEncontradaRoute /> },
  ]
}
