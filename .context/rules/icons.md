# Ícones

- A aplicação usa [`lucide-react`](https://lucide.dev). O código da aplicação importa ícones só de `@/components/icons`; `lucide-react` só pode ser importado em `src/components/icons/` e `src/components/ui/` (shadcn). O ESLint bloqueia o import em qualquer outro lugar.
- `src/components/icons/index.ts` reexporta só os ícones usados, com nomes semânticos em português: `export { X as IconeFechar } from 'lucide-react'`.
- Tamanho e traço padrão (16 px, `stroke-width` 1,75) vêm de `svg.lucide` em `src/index.css`. Para outro tamanho use `className="size-5"`; para outro traço, `strokeWidth`.
- Para trocar de biblioteca, altere apenas `src/components/icons/`.
