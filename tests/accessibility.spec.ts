import { test, expect } from '@playwright/test'

test.describe('Acessibilidade — Página de login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('input de e-mail tem label associado via htmlFor/id', async ({ page }) => {
    const input = page.locator('input#email')
    await expect(input).toBeVisible()
    const label = page.locator('label[for="email"]')
    await expect(label).toBeVisible()
  })

  test('botão Entrar tem nome acessível', async ({ page }) => {
    const btn = page.getByRole('button', { name: /entrar/i })
    await expect(btn).toBeVisible()
  })

  test('mensagem de erro usa role=alert quando API retorna erro', async ({ page }) => {
    await page.route('/api/auth/send-link', (route) =>
      route.fulfill({ status: 500, body: JSON.stringify({ error: 'Erro' }) })
    )
    await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 3000 })
  })

  test('botão fica desabilitado durante envio (evita double-submit)', async ({ page }) => {
    await page.route('/api/auth/send-link', async (route) => {
      await new Promise((r) => setTimeout(r, 1000))
      await route.fulfill({ status: 200, body: JSON.stringify({ ok: true }) })
    })
    await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page.getByRole('button', { name: /enviando/i })).toBeDisabled({ timeout: 500 })
  })
})
