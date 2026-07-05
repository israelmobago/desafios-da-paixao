import { test, expect, type Page } from '@playwright/test'

// US-018 — Bônus (área logada). Materiais internos: texto (com detalhe) e atalhos.

async function cadastrarEEntrar(page: Page, tag: string) {
  const email = `e2e+bonus${tag}${Date.now()}@test.com`
  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill('senhaForte123')
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })
}

test('visitante sem sessão é redirecionado ao login', async ({ page }) => {
  await page.goto('/bonus')
  await expect(page).toHaveURL(/\/login/)
})

test('logada vê os bônus e abre um material em texto', async ({ page }) => {
  await cadastrarEEntrar(page, 'a')

  await page.goto('/bonus')
  await expect(page.getByRole('heading', { name: 'Bônus' })).toBeVisible()

  await page.getByText('Roteiro: reabrir a conversa depois do sumiço').click()
  await expect(page).toHaveURL(/\/bonus\/roteiro-reabrir-conversa/)
  // O corpo do material aparece (guardrail: teste de realidade antes de reabrir).
  await expect(page.getByText(/teste de realidade/i)).toBeVisible()
})

test('slug de bônus inexistente retorna 404', async ({ page }) => {
  await cadastrarEEntrar(page, 'b')
  const resp = await page.goto('/bonus/nao-existe')
  expect(resp?.status()).toBe(404)
})
