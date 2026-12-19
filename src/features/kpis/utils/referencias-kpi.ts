import { colecaoKpis } from '../data/colecao-kpis'

/** Troca (`novo`) ou remove (sem `novo`) o código `antigo` em "KPIs relacionados" dos demais KPIs. */
export function atualizarReferencias(antigo: string, novo?: string) {
  colecaoKpis.listar()
    .filter((kpi) => kpi.relacionados.includes(antigo))
    .forEach((kpi) => {
      const restantes = kpi.relacionados.filter((codigo) => codigo !== antigo)
      colecaoKpis.atualizar(kpi.id, { relacionados: novo ? [...restantes, novo] : restantes })
    })
}
