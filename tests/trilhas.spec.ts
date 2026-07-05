import { test, expect } from '@playwright/test'

// Trilhas por Situação — conteúdo estático (sem DB). Usuário efêmero por run:
// cadastra, abre a lista de trilhas, entra numa trilha e confere que os passos
// aparecem e apontam para telas reais.
test('lista as trilhas e abre o passo a passo de uma', async ({ page }) => {
  const email = `e2e+trilhas${Date.now()}@test.com`
  const password = 'senhaForte123'

  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })

  await page.goto('/trilhas')
  await expect(page.getByRole('heading', { name: /trilhas por situação/i })).toBeVisible()

  // Abre a trilha "Ele sumiu".
  await page.goto('/trilhas/ele-sumiu')
  await expect(page.getByRole('heading', { name: /ele sumiu/i })).toBeVisible()
  // Primeiro passo é o Diagnóstico (guardrail de marca) e é um link real.
  const primeiroPasso = page.getByRole('link', { name: /diagnóstico/i }).first()
  await expect(primeiroPasso).toBeVisible()
  await expect(primeiroPasso).toHaveAttribute('href', '/diagnostico')

  // slug inexistente → 404.
  const resp = await page.goto('/trilhas/nao-existe')
  expect(resp?.status()).toBe(404)
})
