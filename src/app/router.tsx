import type { RouteObject } from 'react-router'
import { ErroRota } from '@/components/errors/erro-rota'
import { RootRoute } from './routes/root'
import { type OpcoesRotas, criarRotasPublicas } from './rotas-publicas'

export function criarRotas(opcoes: OpcoesRotas): RouteObject[] {
  return [{ element: <RootRoute exibirDesignSystem={opcoes.exibirDesignSystem} />, errorElement: <ErroRota />, children: criarRotasPublicas(opcoes) }]
}
