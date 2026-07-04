import { test, expect } from '@playwright/test'

test.describe('Lei de Doherty — feedback de carregamento', () => {

  test.describe('Login — estado de carregamento', () => {
    test('botão exibe "Enviando…" e fica desabilitado durante requisição lenta', async ({ page }) => {
      // Intercepta e adiciona delay artificial
      await page.route('/api/auth/send-link', async (route) => {
        await new Promise((r) => setTimeout(r, 1500))
        await route.fulfill({ status: 200, body: JSON.stringify({ ok: true }) })
      })

      await page.goto('/login')
      await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
      await page.getByRole('button', { name: /entrar/i }).click()

      // Deve mostrar feedback imediatamente (< 300ms)
      await expect(page.getByRole('button', { name: /enviando/i })).toBeVisible({ timeout: 500 })
      await expect(page.getByRole('button', { name: /enviando/i })).toBeDisabled()
    })

    test('campo email fica desabilitado durante envio', async ({ page }) => {
      await page.route('/api/auth/send-link', async (route) => {
        await new Promise((r) => setTimeout(r, 1000))
        await route.fulfill({ status: 200, body: JSON.stringify({ ok: true }) })
      })

      await page.goto('/login')
      await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
      await page.getByRole('button', { name: /entrar/i }).click()

      await expect(page.getByRole('textbox', { name: /e-mail/i })).toBeDisabled({ timeout: 500 })
    })
  })

  test.describe('Rota protegida — redirect rápido sem freeze', () => {
    test('/dashboard redireciona para /login sem demorar mais de 3s', async ({ page }) => {
      const start = Date.now()
      await page.goto('/dashboard')
      await expect(page).toHaveURL(/\/login/, { timeout: 3000 })
      expect(Date.now() - start).toBeLessThan(3000)
    })
  })
})
