import { expect, it, vi } from 'vitest'
import { criarColecaoEmMemoria } from './colecao-em-memoria'

it('CA-06: lista os iniciais, inclui itens, notifica quem assina e mantém a lista anterior intacta', () => {
  const colecao = criarColecaoEmMemoria([{ id: 'a' }])
  const ouvinte = vi.fn()
  const anterior = colecao.listar()
  const cancelar = colecao.assinar(ouvinte)

  colecao.adicionar({ id: 'b' })
  cancelar()
  colecao.adicionar({ id: 'c' })

  expect(anterior).toEqual([{ id: 'a' }])
  expect(colecao.listar()).toEqual([{ id: 'a' }, { id: 'b' }, { id: 'c' }])
  expect(ouvinte).toHaveBeenCalledTimes(1)
})

it('CA-06: reiniciar volta aos itens iniciais', () => {
  const colecao = criarColecaoEmMemoria([{ id: 'a' }])
  colecao.adicionar({ id: 'b' })

  colecao.reiniciar()

  expect(colecao.listar()).toEqual([{ id: 'a' }])
})

it('CA-14: atualiza e remove por id, notifica quem assina e mantém a lista anterior intacta', () => {
  const colecao = criarColecaoEmMemoria([
    { id: 'a', texto: 'um' },
    { id: 'b', texto: 'dois' },
  ])
  const ouvinte = vi.fn()
  colecao.assinar(ouvinte)
  const anterior = colecao.listar()

  colecao.atualizar('a', { texto: 'novo' })
  colecao.remover('b')
  colecao.atualizar('inexistente', { texto: 'x' })
  colecao.remover('inexistente')

  expect(anterior).toEqual([
    { id: 'a', texto: 'um' },
    { id: 'b', texto: 'dois' },
  ])
  expect(colecao.listar()).toEqual([{ id: 'a', texto: 'novo' }])
  expect(ouvinte).toHaveBeenCalledTimes(2)
})
