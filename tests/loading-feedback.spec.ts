import { test, expect } from '@playwright/test'

test.describe('Lei de Doherty — feedback de carregamento', () => {

  test.describe('Rota protegida — redirect rápido sem freeze', () => {
    test('/dashboard redireciona para /login sem demorar mais de 3s', async ({ page }) => {
      const start = Date.now()
      await page.goto('/dashboard')
      await expect(page).toHaveURL(/\/login/, { timeout: 3000 })
      expect(Date.now() - start).toBeLessThan(3000)
    })
  })
})
