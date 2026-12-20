import { toPng } from 'html-to-image'

const esperarQuadro = () => new Promise<void>((resolver) => requestAnimationFrame(() => resolver()))

/** Captura o elemento como PNG (data URL), com a largura total do conteúdo e sem os nós marcados com `data-exportar-ignorar`. */
export async function capturarElementoPng(elemento: HTMLElement) {
  elemento.setAttribute('data-exportando', '')
  try {
    await esperarQuadro()
    return await toPng(elemento, {
      pixelRatio: 2,
      width: Math.max(elemento.scrollWidth, elemento.clientWidth),
      backgroundColor: getComputedStyle(elemento).backgroundColor,
      filter: (no) => !(no instanceof HTMLElement && no.hasAttribute('data-exportar-ignorar')),
    })
  } finally {
    elemento.removeAttribute('data-exportando')
  }
}

/** Baixa o elemento como PNG. */
export async function exportarElementoPng(elemento: HTMLElement, nomeArquivo: string) {
  const imagem = await capturarElementoPng(elemento)
  const link = document.createElement('a')
  link.download = nomeArquivo
  link.href = imagem
  link.click()
}
