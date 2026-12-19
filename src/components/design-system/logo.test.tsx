import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Logo } from '@/components/design-system'

function arquivoDoLogo(container: HTMLElement) {
  return container.querySelector('image')?.getAttribute('href') ?? ''
}

it('DS-08: tem nome acessível e escolhe a versão pelo fundo', () => {
  const claro = render(<Logo />)
  expect(screen.getByRole('img', { name: 'FI Group' })).toBeInTheDocument()
  expect(arquivoDoLogo(claro.container)).toContain('logo-preto')
  claro.unmount()

  const escuro = render(<Logo fundo="escuro" />)
  expect(arquivoDoLogo(escuro.container)).toContain('logo-branco')
})

it('DS-08: usa a versão pedida, no lugar da escolhida pelo fundo', () => {
  const { container } = render(<Logo versao="colorido" />)

  expect(arquivoDoLogo(container)).toContain('logo-colorido')
})
