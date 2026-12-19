import type { ValoresTokens } from '../types/tema'

function criarContexto() {
  return document.createElement('canvas').getContext('2d', { willReadFrequently: true })
}

function paraHexadecimal(contexto: CanvasRenderingContext2D, valor: string) {
  contexto.fillStyle = valor
  contexto.fillRect(0, 0, 1, 1)
  const [vermelho, verde, azul] = contexto.getImageData(0, 0, 1, 1).data
  return `#${[vermelho, verde, azul].map((canal) => canal.toString(16).padStart(2, '0')).join('')}`
}

export function lerCor(valor: string) {
  const contexto = criarContexto()
  return contexto ? paraHexadecimal(contexto, valor) : ''
}

export function lerTokens(elemento: HTMLElement, nomes: string[]): ValoresTokens {
  const contexto = criarContexto()
  const estilo = getComputedStyle(elemento)
  return Object.fromEntries(
    nomes.map((nome) => [nome, contexto ? paraHexadecimal(contexto, estilo.getPropertyValue(`--${nome}`)) : '']),
  )
}
