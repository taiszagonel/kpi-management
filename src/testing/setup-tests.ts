import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, beforeEach, vi } from 'vitest'
import { SENHA_TESTE, USUARIO_TESTE } from './credenciais-teste'
import { server } from './mocks/server'

beforeAll(() => {
  // O jsdom não implementa canvas; sem este stub ele escreve um aviso no console.
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  // O jsdom não implementa estas APIs, usadas pelo Radix (select).
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.setPointerCapture = () => undefined
  Element.prototype.releasePointerCapture = () => undefined
  Element.prototype.scrollIntoView = () => undefined
  window.scrollTo = () => undefined
  // O Radix (tooltip, popover) observa o tamanho dos elementos.
  globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
  server.listen({ onUnhandledFrame: 'error' })
})
beforeEach(() => {
  vi.stubEnv('VITE_POC_USUARIO', USUARIO_TESTE)
  vi.stubEnv('VITE_POC_SENHA', SENHA_TESTE)
})
afterEach(() => {
  cleanup()
  localStorage.clear()
  server.resetHandlers()
})
afterAll(() => server.close())
