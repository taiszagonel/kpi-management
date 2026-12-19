import { NOME_APLICACAO } from '@/config/aplicacao'

export function TituloPagina({ pagina }: { pagina: string }) {
  return <title>{`${pagina} | ${NOME_APLICACAO}`}</title>
}
