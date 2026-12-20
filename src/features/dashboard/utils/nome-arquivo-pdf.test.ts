import { describe, expect, it } from 'vitest'
import { nomeArquivoPdf } from './nome-arquivo-pdf'

describe('nomeArquivoPdf', () => {
  it('CA-02: usa a data local no formato AAAA-MM-DD', () => {
    expect(nomeArquivoPdf(new Date(2026, 0, 5))).toBe('dashboard-2026-01-05.pdf')
  })
})
