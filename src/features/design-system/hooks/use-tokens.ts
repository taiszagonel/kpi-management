import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { NOMES_TOKENS } from '../dados/tokens'
import type { Tema, ValoresTokens } from '../types/tema'
import { lerTokens } from '../utils/tokens'

export function useTokens() {
  const area = useRef<HTMLElement | null>(null)
  const [tema, setTema] = useState<Tema>('claro')
  const [valores, setValores] = useState<ValoresTokens>({})
  const definirArea = useCallback((elemento: HTMLElement | null) => {
    area.current = elemento
    if (elemento) setValores(lerTokens(elemento, NOMES_TOKENS))
  }, [])
  const alternarTema = () => {
    flushSync(() => setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro')))
    if (area.current) setValores(lerTokens(area.current, NOMES_TOKENS))
  }
  return { tema, valores, definirArea, alternarTema }
}
