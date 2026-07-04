import { test, expect } from '@playwright/test'

// Diário de Reciprocidade com estado (DB). Usuário efêmero por run: cadastra,
// registra interações, confere o padrão, exclui um registro e no fim apaga a
// conta (que purga os dados — self-cleaning). Requer Supabase local + migration.
test('registra interações, vê o padrão e exclui registro', async ({ page }) => {
  const email = `e2e+diario${Date.now()}@test.com`
  const password = 'senhaForte123'

  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  await page.goto('/diario')
  await expect(page.getByRole('heading', { name: /diário de reciprocidade/i })).toBeVisible()
  // Sem registros → pede mais dados.
  await expect(page.getByText(/poucos registros ainda/i)).toBeVisible()

  // Registra 3 interações; a lista cresce a cada uma.
  for (let i = 0; i < 3; i++) {
    await page.locator('#initiator').selectOption('ELE')
    await page.locator('#quality').selectOption('POSITIVA')
    await page.getByRole('button', { name: /registrar interação/i }).click()
    await expect(page.getByRole('button', { name: /excluir registro/i })).toHaveCount(i + 1, {
      timeout: 15000,
    })
  }

  // Com 3 registros, o resumo do padrão aparece.
  await expect(page.getByText(/registros ·/i)).toBeVisible()

  // Exclui um registro → sobram 2.
  await page.getByRole('button', { name: /excluir registro/i }).first().click()
  await expect(page.getByRole('button', { name: /excluir registro/i })).toHaveCount(2)
})
