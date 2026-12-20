const slug = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const dois = (numero: number) => String(numero).padStart(2, '0')

/** `kpi-<código>-<gráfico>-AAAA-MM-DD.png`, com a data local. */
export function nomeArquivoGrafico(codigo: string, grafico: string, data = new Date()) {
  return `kpi-${slug(codigo)}-${slug(grafico)}-${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}.png`
}
