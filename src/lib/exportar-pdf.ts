import { jsPDF } from 'jspdf'
import { capturarElementoPng } from './exportar-imagem'

/** Baixa o elemento como PDF A4 paisagem, com a largura da página e quebra em novas páginas se passar da altura. */
export async function exportarElementoPdf(elemento: HTMLElement, nomeArquivo: string) {
  const imagem = await capturarElementoPng(elemento)
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const larguraPagina = pdf.internal.pageSize.getWidth()
  const alturaPagina = pdf.internal.pageSize.getHeight()
  const { width, height } = pdf.getImageProperties(imagem)
  const alturaImagem = (height * larguraPagina) / width
  for (let deslocamento = 0; deslocamento < alturaImagem; deslocamento += alturaPagina) {
    if (deslocamento > 0) pdf.addPage()
    pdf.addImage(imagem, 'PNG', 0, deslocamento === 0 ? 0 : -deslocamento,larguraPagina, alturaImagem)
  }
  pdf.save(nomeArquivo)
}
