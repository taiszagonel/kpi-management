import { readdirSync } from 'node:fs'
import js from '@eslint/js'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import importX from 'eslint-plugin-import-x'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const features = readdirSync('./src/features', { withFileTypes: true }).filter((item) => item.isDirectory())
const camadasCompartilhadas = ['components', 'hooks', 'lib', 'stores', 'types', 'utils', 'config']

const zonas = [
  ...features.map(({ name }) => ({
    target: `./src/features/${name}`,
    from: './src/features',
    except: [`./${name}`, ...features.map((feature) => `./${feature.name}/index.ts`)],
    message: 'Importe outra feature só pela API pública (index.ts).',
  })),
  { target: './src/features', from: './src/app', message: 'Features não conhecem rotas.' },
  {
    target: camadasCompartilhadas.map((camada) => `./src/${camada}`),
    from: ['./src/features', './src/app'],
    message: 'Código compartilhado não importa de features nem de app.',
  },
]

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'playwright-report', 'test-results', '.context']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat.recommended],
    plugins: { 'import-x': importX },
    languageOptions: { globals: globals.browser },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver({ noWarnOnMultipleProjects: true, project: ['./tsconfig.app.json', './tsconfig.node.json'] })],
    },
    rules: {
      'import-x/no-restricted-paths': ['error', { zones: zonas }],
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'lucide-react', message: 'Importe ícones de @/components/icons.' }],
          patterns: [{ group: ['@/features/*/*'], message: 'Importe a feature pela API pública (index.ts).' }],
        },
      ],
    },
  },
  {
    files: ['src/**/*.tsx'],
    ignores: ['src/**/*.test.tsx', 'src/testing/**', 'src/components/ui/**'],
    extends: [reactRefresh.configs.vite],
  },
  {
    files: ['src/components/icons/**', 'src/components/ui/**'],
    rules: { 'no-restricted-imports': 'off' },
  },
])
