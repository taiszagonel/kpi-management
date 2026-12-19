import { useState } from 'react'
import { z } from 'zod'

const CHAVE = 'fi-kpi:barra-recolhida'
const esquema = z.boolean().catch(false)

function ler(): boolean {
  try {
    return esquema.parse(JSON.parse(localStorage.getItem(CHAVE) ?? 'null'))
  } catch {
    return false
  }
}

function salvar(recolhida: boolean) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(recolhida))
  } catch {
    // Sem armazenamento, a escolha vale só até recarregar a página.
  }
}

export function useBarraRecolhida() {
  const [recolhida, definirRecolhida] = useState(ler)
  const alternar = () => {
    salvar(!recolhida)
    definirRecolhida(!recolhida)
  }
  return [recolhida, alternar] as const
}
