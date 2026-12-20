import { toPng } from 'html-to-image'

const esperarQuadro = () => new Promise<void>((resolver) => requestAnimationFrame(() => resolver()))

/** Baixa o elemento como PNG, com a largura total do conteúdo e sem os nós marcados com `data-exportar-ignorar`. */
export async function exportarElementoPng(elemento: HTMLElement, nomeArquivo: string) {
  elemento.setAttribute('data-exportando', '')
  try {
    await esperarQuadro()
    const imagem = await toPng(elemento, {
      pixelRatio: 2,
      width: Math.max(elemento.scrollWidth, elemento.clientWidth),
      backgroundColor: getComputedStyle(elemento).backgroundColor,
      filter: (no) => !(no instanceof HTMLElement && no.hasAttribute('data-exportar-ignorar')),
    })
    const link = document.createElement('a')
    link.download = nomeArquivo
    link.href = imagem
    link.click()
  } finally {
    elemento.removeAttribute('data-exportando')
  }
}
