const INICIO = -90
const VARREDURA = 180
const RAIO_EXTERNO = 100
const RAIO_INTERNO = 64
const PRECISAO = 100

const arredondar = (valor: number) => Math.round(valor * PRECISAO) / PRECISAO

/** Ponto do círculo em torno da origem; o ângulo 0 fica no topo e cresce no sentido horário. */
function ponto(raio: number, angulo: number) {
  const radianos = ((angulo - 90) * Math.PI) / 180
  return `${arredondar(raio * Math.cos(radianos))} ${arredondar(raio * Math.sin(radianos))}`
}

function caminhoDoArco(de: number, ate: number) {
  const longo = ate - de > 180 ? 1 : 0
  const fora = `M ${ponto(RAIO_EXTERNO, de)} A ${RAIO_EXTERNO} ${RAIO_EXTERNO} 0 ${longo} 1 ${ponto(RAIO_EXTERNO, ate)}`
  const dentro = `L ${ponto(RAIO_INTERNO, ate)} A ${RAIO_INTERNO} ${RAIO_INTERNO} 0 ${longo} 0 ${ponto(RAIO_INTERNO, de)}`
  return `${fora} ${dentro} Z`
}

/** Um caminho SVG por quantidade, repartindo a meia-lua (da esquerda para a direita) na mesma proporção. */
export function caminhosMeiaLua(quantidades: readonly number[]) {
  const total = quantidades.reduce((soma, quantidade) => soma + quantidade, 0)
  let de = INICIO
  return quantidades.map((quantidade) => {
    const ate = de + (quantidade / total) * VARREDURA
    const caminho = caminhoDoArco(de, ate)
    de = ate
    return caminho
  })
}
