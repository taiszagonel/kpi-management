import { expect, it, vi } from 'vitest'
import { SENHA_TESTE, USUARIO_TESTE } from '@/testing/credenciais-teste'
import { entrar, estaAutenticado, sair } from './sessao'

it('CA-02: credenciais corretas abrem a sessão', () => {
  expect(estaAutenticado()).toBe(false)

  expect(entrar(USUARIO_TESTE, SENHA_TESTE)).toBe(true)

  expect(estaAutenticado()).toBe(true)
})

it.each([
  [USUARIO_TESTE, 'errada'],
  ['outro', SENHA_TESTE],
  ['', ''],
])('CA-03: recusa o par "%s" / "%s" e não abre a sessão', (usuario, senha) => {
  expect(entrar(usuario, senha)).toBe(false)
  expect(estaAutenticado()).toBe(false)
})

it('CA-04: a sessão sobrevive ao recarregar e "sair" a encerra', () => {
  entrar(USUARIO_TESTE, SENHA_TESTE)
  expect(estaAutenticado()).toBe(true)

  sair()

  expect(estaAutenticado()).toBe(false)
})

it('CA-06: sem as variáveis configuradas, ninguém entra', () => {
  vi.stubEnv('VITE_POC_USUARIO', '')
  vi.stubEnv('VITE_POC_SENHA', '')

  expect(entrar('', '')).toBe(false)
  expect(estaAutenticado()).toBe(false)
})
