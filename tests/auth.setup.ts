import { test as setup, expect } from '@playwright/test'

// Faz login uma única vez e salva a sessão; os testes autenticados reusam esse
// storageState (evita repetir login e esbarrar no rate limit). Requer o admin
// semeado: `pnpm seed:dev` (admin@admin.com / admin1234).
const authFile = 'playwright/.auth/user.json'

setup('authenticate', async ({ page }) => {
  await page.goto('/login')
  await page.locator('#email').fill('admin@admin.com')
  await page.locator('#password').fill('admin1234')
  await page.getByRole('button', { name: /entrar/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })
  await page.context().storageState({ path: authFile })
})
