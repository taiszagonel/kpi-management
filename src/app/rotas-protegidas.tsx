import { Navigate, type RouteObject } from 'react-router'
import { paths } from '@/config/paths'
import { CategoriasRoute } from './routes/categorias'
import { InicioRoute } from './routes/inicio'
import { KpisRoute } from './routes/kpis'
import { NaoEncontradaRoute } from './routes/nao-encontrada'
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

const rotaSandboxRealizado: RouteObject = {
  path: paths.sandboxRealizado,
  HydrateFallback: () => null,
  lazy: async () => {
    const { SandboxRealizadoRoute } = await import('./routes/sandbox-realizado')
    return { Component: SandboxRealizadoRoute }
  },
}

const rotaSandboxEvolucao: RouteObject = {
  path: paths.sandboxEvolucao,
  HydrateFallback: () => null,
  lazy: async () => {
    const { SandboxEvolucaoRoute } = await import('./routes/sandbox-evolucao')
    return { Component: SandboxEvolucaoRoute }
  },
}

const rotaKpi: RouteObject = {
  path: paths.kpi,
  HydrateFallback: () => null,
  lazy: async () => {
    const { KpiRoute } = await import('./routes/kpi')
    return { Component: KpiRoute }
  },
}

export function criarRotasProtegidas({ exibirDesignSystem }: OpcoesRotas): RouteObject[] {
  return [
    { path: paths.inicio, element: <InicioRoute /> },
    { path: paths.kpis, element: <KpisRoute /> },
    { path: paths.kpisAntigo, element: <Navigate to={paths.kpis} replace /> },
    rotaKpi,
    { path: paths.unidades, element: <UnidadesRoute /> },
    { path: paths.categorias, element: <CategoriasRoute /> },
    ...(exibirDesignSystem ? [rotaDesignSystem, rotaSandboxRealizado, rotaSandboxEvolucao] : []),
    { path: '*', element: <NaoEncontradaRoute /> },
  ]
}
