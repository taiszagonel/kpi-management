import { defineConfig, devices } from '@playwright/test'
import { SENHA_TESTE, USUARIO_TESTE } from './src/testing/credenciais-teste'

const URL_LOCAL = 'http://localhost:5173'
const SESSAO_ATIVA = { cookies: [], origins: [{ origin: URL_LOCAL, localStorage: [{ name: 'fi-kpi:sessao', value: 'ativa' }] }] }

export default defineConfig({
  testDir: './e2e',
  // Os testes começam com a sessão aberta; o de login a descarta com `test.use`.
  use: { baseURL: URL_LOCAL, trace: 'on-first-retry', storageState: SESSAO_ATIVA },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev -- --strictPort',
    url: URL_LOCAL,
    reuseExistingServer: false,
    env: { VITE_POC_USUARIO: USUARIO_TESTE, VITE_POC_SENHA: SENHA_TESTE },
  },
})
