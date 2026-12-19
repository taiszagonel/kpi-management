import type { RouteObject } from 'react-router'
import { paths } from '@/config/paths'
import { InicioRoute } from './routes/inicio'
import { NaoEncontradaRoute } from './routes/nao-encontrada'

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
    ...(exibirDesignSystem ? [rotaDesignSystem] : []),
    { path: '*', element: <NaoEncontradaRoute /> },
  ]
}
