import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Leva a janela ao topo sempre que o caminho da rota muda. */
export function RolarAoTopo() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
