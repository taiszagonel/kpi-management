import { defineConfig, devices } from '@playwright/test'

const URL_LOCAL = 'http://localhost:5173'

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: URL_LOCAL, trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run dev -- --strictPort', url: URL_LOCAL, reuseExistingServer: false },
})
