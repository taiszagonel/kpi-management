import { useState } from 'react'
import { Botao, Cartao, DialogoConfirmacao, Tabela } from '@/components/design-system'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { useColecaoEmMemoria } from '@/lib/use-colecao-em-memoria'
import { colecaoKpis } from '../data/colecao-kpis'
import type { KpiFormulario } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'
import { converterFormulario, criarKpi } from '../utils/criar-kpi'
import { competenciaAtual } from '../utils/competencia'
import { registrarMudanca, removerLancamentos } from '../utils/lancamentos'
import { atualizarReferencias } from '../utils/referencias-kpi'
import { AcoesLinhaKpi, type AcaoKpi } from './acoes-linha-kpi'
import { COLUNAS_KPI } from './colunas-kpi'
import { GavetaKpi } from './gaveta-kpi'

type Estado = { modo: AcaoKpi | 'novo'; item?: Kpi }

type Props = { titulo: string; descricao: string }

export function KpisCadastro({ titulo, descricao }: Props) {
  const kpis = useColecaoEmMemoria(colecaoKpis)
  const [estado, definirEstado] = useState<Estado | null>(null)
  const fechar = () => definirEstado(null)
  const salvar = (valores: KpiFormulario) => {
    const { item } = estado ?? {}
    if (!item) colecaoKpis.adicionar(criarKpi(valores))
    else {
      const dados = converterFormulario(valores)
      colecaoKpis.atualizar(item.id, dados)
      if (dados.codigo !== item.codigo) atualizarReferencias(item.codigo, dados.codigo)
      registrarMudanca({ kpiId: item.id, anterior: item.realizado, novo: dados.realizado, competencia: competenciaAtual() }, 'Edição do cadastro')
    }
    fechar()
  }
  const excluir = () => {
    if (!estado?.item) return
    colecaoKpis.remover(estado.item.id)
    atualizarReferencias(estado.item.codigo)
    removerLancamentos(estado.item.id)
  }
  const modoGaveta = estado && estado.modo !== 'excluir' ? estado.modo : null
  return (
    <>
      <CabecalhoPagina
        secao="Cadastros"
        titulo={titulo}
        descricao={descricao}
        acoes={<Botao onClick={() => definirEstado({ modo: 'novo' })}>Novo cadastro</Botao>}
      />
      <ConteudoPagina sobreposto>
        <Cartao>
          <Tabela<Kpi>
            legenda="KPIs"
            colunas={COLUNAS_KPI}
            linhas={[...kpis]}
            chaveLinha={(kpi) => kpi.id}
            acaoLinha={(kpi) => <AcoesLinhaKpi kpi={kpi} aoEscolher={(acao, item) => definirEstado({ modo: acao, item })} />}
            mensagemVazia="Nenhum KPI cadastrado ainda."
          />
        </Cartao>
      </ConteudoPagina>
      <GavetaKpi modo={modoGaveta} kpi={estado?.item} aoFechar={fechar} aoSalvar={salvar} />
      <DialogoConfirmacao
        aberto={estado?.modo === 'excluir'}
        aoMudarAberto={(aberto) => !aberto && fechar()}
        titulo={`Excluir ${estado?.item?.codigo}?`}
        descricao={`O KPI "${estado?.item?.codigo} — ${estado?.item?.nome}" será removido, inclusive de "KPIs relacionados" dos demais. Esta ação não pode ser desfeita.`}
        rotuloConfirmar="Excluir"
        aoConfirmar={excluir}
      />
    </>
  )
}
