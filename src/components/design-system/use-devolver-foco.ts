import { useRef } from 'react'

// Aberta por estado (sem gatilho do Radix), a gaveta guarda quem tinha o foco para devolvê-lo ao fechar.
export function useDevolverFoco() {
  const origem = useRef<HTMLElement | null>(null)
  return {
    onOpenAutoFocus: () => {
      origem.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    },
    onCloseAutoFocus: (evento: Event) => {
      evento.preventDefault()
      origem.current?.focus()
    },
  }
}
