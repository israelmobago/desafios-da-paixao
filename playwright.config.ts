import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { defineConfig, devices } from '@playwright/test'

// Alguns ambientes sandbox (ex.: WSL sem root) não têm as libs de sistema NSS/NSPR
// que o Chromium precisa. Se as libs extraídas localmente existirem, elas são
// adicionadas ao LD_LIBRARY_PATH. Em CI/máquinas com libs de sistema o diretório
// não existe e nada muda. Ver README (seção "Testes E2E").
const localSysLibs = join(homedir(), '.cache/playwright-sysdeps/root/usr/lib/x86_64-linux-gnu')
if (existsSync(localSysLibs)) {
  process.env.LD_LIBRARY_PATH = [localSysLibs, process.env.LD_LIBRARY_PATH]
    .filter(Boolean)
    .join(':')
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    // Login uma vez; os testes autenticados (mvp.spec) reusam a sessão salva.
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: /mvp\.spec\.ts/,
    },
    {
      name: 'chromium-auth',
      testMatch: /mvp\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
      testIgnore: /mvp\.spec\.ts/,
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 14'] },
      testIgnore: /mvp\.spec\.ts/,
    },
  ],
  webServer: {
    // E2E roda contra o build de produção: sem compilação sob demanda do dev
    // (que estoura o timeout na 1ª server action). Localmente reusa um servidor
    // já ativo na :3000, se houver (iteração rápida com `pnpm start`).
    command: 'pnpm build && pnpm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
})
