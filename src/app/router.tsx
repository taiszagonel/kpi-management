import type { RouteObject } from 'react-router'
import { ErroRota } from '@/components/errors/erro-rota'
import { exigirSessao } from './guarda-sessao'
import { RootRoute } from './routes/root'
import { type OpcoesRotas, criarRotasProtegidas } from './rotas-protegidas'
import { rotaLogin } from './rotas-publicas'

export function criarRotas(opcoes: OpcoesRotas): RouteObject[] {
  return [
    {
      loader: exigirSessao,
      element: <RootRoute exibirDesignSystem={opcoes.exibirDesignSystem} />,
      errorElement: <ErroRota />,
      children: criarRotasProtegidas(opcoes),
    },
    { ...rotaLogin, errorElement: <ErroRota /> },
  ]
}
