import { act, renderHook } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { useBarraRecolhida } from './use-barra-recolhida'

afterEach(() => localStorage.clear())

it('CA-03.04: guarda a escolha e a lê de novo', () => {
  const primeira = renderHook(() => useBarraRecolhida())
  expect(primeira.result.current[0]).toBe(false)

  act(() => primeira.result.current[1]())
  expect(primeira.result.current[0]).toBe(true)

  const segunda = renderHook(() => useBarraRecolhida())
  expect(segunda.result.current[0]).toBe(true)
})

it.each(['abc', '"sim"', '{"a":1}', 'null'])('CA-03.04: ignora valor inválido (%s)', (valor) => {
  localStorage.setItem('fi-kpi:barra-recolhida', valor)

  const { result } = renderHook(() => useBarraRecolhida())

  expect(result.current[0]).toBe(false)
})
