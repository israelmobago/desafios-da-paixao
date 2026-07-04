import { test, expect } from '@playwright/test'

test.describe('Estados de erro — Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('API retorna 500 → exibe mensagem de erro com role=alert', async ({ page }) => {
    await page.route('/api/auth/send-link', (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Erro interno do servidor' }),
      })
    )
    await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 3000 })
    await expect(page.getByRole('alert')).toContainText(/erro|errado/i)
  })

  test('falha de rede (fetch throw) → exibe mensagem de sem conexão com role=alert', async ({ page }) => {
    await page.route('/api/auth/send-link', (route) => route.abort('failed'))
    await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 3000 })
    await expect(page.getByRole('alert')).toContainText(/conexão|internet|errado/i)
  })

  test('após erro, botão volta ao estado normal (não trava em loading)', async ({ page }) => {
    await page.route('/api/auth/send-link', (route) =>
      route.fulfill({ status: 500, body: JSON.stringify({ error: 'erro' }) })
    )
    await page.getByRole('textbox', { name: /e-mail/i }).fill('teste@example.com')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 3000 })
    // Botão deve voltar ao estado normal, não ficar "Enviando..."
    await expect(page.getByRole('button', { name: /entrar/i })).not.toBeDisabled()
  })
})

test.describe('Estados de erro — Auth callback', () => {
  test('/auth/callback sem parâmetro code redireciona para /login com error=auth', async ({ page }) => {
    await page.goto('/auth/callback')
    await expect(page).toHaveURL(/\/login/, { timeout: 5000 })
    await expect(page).toHaveURL(/error=auth/)
  })
})
