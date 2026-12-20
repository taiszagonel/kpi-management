const dois = (numero: number) => String(numero).padStart(2, '0')

/** `dashboard-AAAA-MM-DD.pdf`, com a data local. */
export function nomeArquivoPdf(data = new Date()) {
  return `dashboard-${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}.pdf`
}
