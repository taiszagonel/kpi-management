// Classifica uma chamada de ferramenta de agente (Claude Code ou Codex) em mensagens
// de rastreio do fluxo SDD. Função pura: não lê arquivos nem estado.

/** Ferramentas que escrevem arquivos (Claude Code e Codex). */
export const FERRAMENTAS_DE_ESCRITA = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'apply_patch'])

const SEGMENTO = '[\\w.-]+'

/** Gatilhos válidos para qualquer ferramenta (leitura ou escrita). */
const GATILHOS_GERAIS = [
  { padrao: /\.context\/skills\/([\w-]+)\//g, mensagem: (nome) => `▶ Skill do projeto: ${nome}` },
  { padrao: /(?<!\.context\/)skills\/([\w:-]+)\/SKILL\.md/g, mensagem: (nome) => `▶ Skill: ${nome}` },
  { padrao: /\.context\/rules\/([\w-]+)\.md/g, mensagem: (nome) => `▶ Regra: ${nome}` },
  { padrao: /\.context\/design-refs\/([\w.-]+\.\w+)/g, mensagem: (nome) => `▶ Referência visual: ${nome}` },
  {
    padrao: new RegExp(`\\.context/functional-requirements/((?:${SEGMENTO}/)*${SEGMENTO}\\.md)`, 'g'),
    mensagem: (caminho) => `▶ SDD 1/5 Especificação: ${caminho}`,
  },
]

/** Gatilhos que só valem para caminhos escritos (um caminho por linha, relativo à raiz quando possível). */
const GATILHOS_DE_ESCRITA = [
  { padrao: /\.context\/plans\/([\w-]+)\/(?:plan[\w-]*|README)\.md/g, mensagem: (pasta) => `▶ SDD 2/5 Plano: ${pasta}` },
  { padrao: /^src\//gm, mensagem: () => '▶ SDD 3/5 Implementação' },
  { padrao: /\.context\/test-scenarios\/([\w-]+\/[\w-]+)\//g, mensagem: (tela) => `▶ SDD 4/5 Testes manuais: ${tela}` },
  { padrao: /\.context\/plans\/([\w-]+)\/test-report\.md/g, mensagem: (pasta) => `▶ SDD 4/5 Testes manuais: ${pasta}` },
  { padrao: /\.context\/plans\/([\w-]+)\/execution\.md/g, mensagem: (pasta) => `▶ SDD 5/5 Execução: ${pasta}` },
]

/** Cabeçalhos de arquivo do formato de patch do Codex. */
const CABECALHO_DE_PATCH = /\*\*\* (?:Add File|Update File|Delete File|Move to): ([^"\\]+)/g

const normalizarBarras = (texto) => texto.replaceAll('\\', '/')

/** Serializa a entrada e normaliza separadores do Windows para `/`. */
function textoNormalizado(entrada) {
  const texto = JSON.stringify(entrada ?? null) ?? ''
  // No JSON, uma barra invertida literal vira `\\`; ela é trocada por `/`.
  return texto.replaceAll('\\\\', '/')
}

/** Caminhos escritos pela chamada: campos de caminho ou cabeçalhos de patch, nunca o conteúdo. */
function caminhosEscritos(entrada) {
  const campos = ['file_path', 'notebook_path']
    .map((campo) => entrada?.[campo])
    .filter((valor) => typeof valor === 'string')
    .map(normalizarBarras)
  const doPatch = [...textoNormalizado(entrada).matchAll(CABECALHO_DE_PATCH)].map((achado) => achado[1].trim())
  return [...campos, ...doPatch]
}

/** Torna o caminho relativo à raiz do projeto quando ele está dentro dela. */
function relativoARaiz(caminho, raiz) {
  if (!raiz) return caminho
  const prefixo = `${normalizarBarras(raiz).replace(/\/+$/, '')}/`
  return caminho.toLowerCase().startsWith(prefixo.toLowerCase()) ? caminho.slice(prefixo.length) : caminho
}

function coletar(texto, gatilhos) {
  return gatilhos.flatMap(({ padrao, mensagem }) =>
    [...texto.matchAll(padrao)].map((achado) => ({ posicao: achado.index, mensagem: mensagem(achado[1]) })),
  )
}

/**
 * Retorna as mensagens de rastreio de uma chamada, sem duplicatas,
 * na ordem em que os caminhos aparecem.
 * @param {string} nomeFerramenta
 * @param {unknown} entrada `tool_input` da chamada
 * @param {string} [raiz] diretório raiz do projeto (`cwd` da chamada)
 * @returns {string[]}
 */
export function classificarChamada(nomeFerramenta, entrada, raiz) {
  if (nomeFerramenta === 'Skill' && typeof entrada?.skill === 'string') {
    return [`▶ Skill: ${entrada.skill}`]
  }

  const escrita = FERRAMENTAS_DE_ESCRITA.has(nomeFerramenta)
  const texto = escrita
    ? caminhosEscritos(entrada).map((caminho) => relativoARaiz(caminho, raiz)).join('\n')
    : textoNormalizado(entrada)
  const gatilhos = escrita ? [...GATILHOS_GERAIS, ...GATILHOS_DE_ESCRITA] : GATILHOS_GERAIS
  const mensagens = coletar(texto, gatilhos)
    .sort((a, b) => a.posicao - b.posicao)
    .map(({ mensagem }) => mensagem)

  return [...new Set(mensagens)]
}
