import { test, expect } from '@playwright/test'

// US-008 — Checklist antes de enviar. Fecha a lacuna de E2E (só havia unit).
// Usuário efêmero por run: cadastra, responde as 7 perguntas e vê o veredito.
test('responde o checklist e vê o veredito', async ({ page }) => {
  const email = `e2e+check${Date.now()}@test.com`
  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill('senhaForte123')
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  await page.goto('/checklist')
  await expect(page.getByRole('heading', { name: /checklist antes de enviar/i })).toBeVisible()

  // Respostas que levam a "Pode enviar": sem sinal vermelho e sem ansiedade.
  const respostas = ['Não', 'Não', 'Não', 'Não', 'Sim', 'Sim', 'Sim']
  for (const r of respostas) {
    await page.getByRole('button', { name: r, exact: true }).click()
  }

  await expect(page.getByText('Pode enviar').first()).toBeVisible()
  await expect(page.getByRole('button', { name: /refazer checklist/i })).toBeVisible()
})
