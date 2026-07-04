import { test, expect } from '@playwright/test'

test.describe('Tempo de resposta — Lei de Doherty', () => {
  test('/login renderiza conteúdo visível em menos de 2s', async ({ page }) => {
    const start = Date.now()
    await page.goto('/login')
    await expect(page.getByRole('textbox', { name: /e-mail/i })).toBeVisible({ timeout: 2000 })
    expect(Date.now() - start).toBeLessThan(2000)
  })

  test('/dashboard sem sessão redireciona em menos de 2s', async ({ page }) => {
    const start = Date.now()
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/, { timeout: 2000 })
    expect(Date.now() - start).toBeLessThan(2000)
  })
})
