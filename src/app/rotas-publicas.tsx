import type { RouteObject } from 'react-router'
import { paths } from '@/config/paths'
import { dispensarLogin } from './guarda-sessao'
import { LoginRoute } from './routes/login'

/** Única rota sem login. Sem menu lateral: o router a monta fora do `RootRoute`. */
export const rotaLogin: RouteObject = { path: paths.login, loader: dispensarLogin, element: <LoginRoute /> }
