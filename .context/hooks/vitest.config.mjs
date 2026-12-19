import { defineConfig } from 'vitest/config'

// Testes dos hooks de agentes: ambiente node, sem o setup da aplicação.
export default defineConfig({
  test: {
    root: import.meta.dirname,
    environment: 'node',
    include: ['**/*.test.mjs'],
  },
})
