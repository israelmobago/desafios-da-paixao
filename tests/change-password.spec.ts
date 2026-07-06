import { test, expect } from '@playwright/test'

// Troca de senha estando logada (recuperação sem e-mail, caminho self-service).
// Usuário efêmero por run: cadastra, troca a senha, sai, entra com a senha nova
// e no fim exclui a conta (não suja o banco). Requer migration aplicada e
// Supabase local no ar. Não usa storageState (cria a própria sessão).
test('troca a senha logada, sai e entra com a nova senha', async ({ page }) => {
  const email = `e2e-pwd+${Date.now()}@test.com`
  const oldPassword = 'senhaAntiga123'
  const newPassword = 'senhaNova456'

  // 1. Cadastro → dashboard
  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(oldPassword)
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  // 2. Minha conta → trocar senha
  await page.getByRole('button', { name: /menu do usuário/i }).click()
  await page.getByRole('link', { name: /minha conta/i }).click()
  await expect(page).toHaveURL(/\/conta/)
  await page.locator('#password').fill(newPassword)
  await page.locator('#confirmPassword').fill(newPassword)
  await page.getByRole('button', { name: /trocar senha/i }).click()
  await expect(page.getByRole('status')).toHaveText(/senha alterada/i)

  // 3. Sair
  await page.getByRole('button', { name: /menu do usuário/i }).click()
  await page.getByRole('button', { name: /sair/i }).click()
  await expect(page).toHaveURL(/\/login/, { timeout: 30000 })

  // 4. A senha antiga não vale mais
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(oldPassword)
  await page.getByRole('button', { name: /entrar/i }).click()
  await expect(page).toHaveURL(/\/login/)
  await expect(page.getByRole('alert')).toBeVisible()

  // 5. A senha nova entra
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(newPassword)
  await page.getByRole('button', { name: /entrar/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  // 6. Cleanup: exclui a conta efêmera
  await page.getByRole('button', { name: /menu do usuário/i }).click()
  await page.getByRole('link', { name: /minha conta/i }).click()
  await page.getByRole('button', { name: /excluir minha conta/i }).click()
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: /confirmar exclusão/i }).click()
  await expect(page).toHaveURL('/', { timeout: 30000 })
})
