import { test, expect } from '@playwright/test'

// Fluxo de auto-cadastro + exclusão de conta (LGPD). Usuário efêmero por run:
// o próprio teste cria a conta e a apaga no fim, sem sujar o banco nem depender
// de storageState. Requer a migration aplicada no banco local (tabelas do
// usuário existem) e o Supabase local no ar.
test('cadastra, entra, exclui a conta e não consegue mais logar', async ({ page }) => {
  const email = `e2e+${Date.now()}@test.com`
  const password = 'senhaForte123'

  // 1. Cadastro com consentimento → dashboard
  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  // 2. Menu do usuário → Minha conta
  await page.getByRole('button', { name: /menu do usuário/i }).click()
  await page.getByRole('link', { name: /minha conta/i }).click()
  await expect(page).toHaveURL(/\/conta/)
  // o e-mail aparece no header e na página; escopar no main evita ambiguidade
  await expect(page.getByRole('main').getByText(email)).toBeVisible()

  // 3. Excluir conta: revela confirmação, marca ciência, confirma → landing
  await page.getByRole('button', { name: /excluir minha conta/i }).click()
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: /confirmar exclusão/i }).click()
  await expect(page).toHaveURL('/', { timeout: 30000 })

  // 4. As credenciais não valem mais (conta removida)
  await page.goto('/login')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.getByRole('button', { name: /entrar/i }).click()
  await expect(page).toHaveURL(/\/login/)
  await expect(page.getByRole('alert')).toBeVisible()
})
