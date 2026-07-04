import { test, expect } from '@playwright/test'

// Plano de 7 Dias com estado (DB). Usuário efêmero por run: cadastra, marca um
// dia como feito, confere o progresso e desmarca. O upsert é idempotente por
// (userId, day). Requer Supabase local + migration.
test('marca um dia, vê o progresso e desmarca', async ({ page }) => {
  const email = `e2e+plano${Date.now()}@test.com`
  const password = 'senhaForte123'

  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  await page.goto('/plano')
  await expect(page.getByRole('heading', { name: /plano de 7 dias/i })).toBeVisible()
  // Nada feito ainda → 0 de 7.
  await expect(page.getByText(/0 de 7 dias/i)).toBeVisible()

  // Marca o primeiro dia como feito → progresso reflete 1 de 7.
  await page.getByRole('button', { name: /marcar como feito/i }).first().click()
  await expect(page.getByText(/1 de 7 dias/i)).toBeVisible({ timeout: 15000 })

  // Desmarca → volta a 0 de 7.
  await page.getByRole('button', { name: /desmarcar/i }).first().click()
  await expect(page.getByText(/0 de 7 dias/i)).toBeVisible({ timeout: 15000 })
})
