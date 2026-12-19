function canal(valor: number) {
  const proporcao = valor / 255
  return proporcao <= 0.03928 ? proporcao / 12.92 : ((proporcao + 0.055) / 1.055) ** 2.4
}

function luminancia(hexadecimal: string) {
  const numero = Number.parseInt(hexadecimal.slice(1), 16)
  return 0.2126 * canal(numero >> 16) + 0.7152 * canal((numero >> 8) & 255) + 0.0722 * canal(numero & 255)
}

export function razaoContraste(corA: string, corB: string) {
  const [maior, menor] = [luminancia(corA), luminancia(corB)].sort((a, b) => b - a)
  return (maior + 0.05) / (menor + 0.05)
}

export function formatarRazao(razao: number) {
  return `${razao.toFixed(2).replace('.', ',')}:1`
}
