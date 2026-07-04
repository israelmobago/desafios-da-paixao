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

  test('campo de senha tem label associado via htmlFor/id', async ({ page }) => {
    const input = page.locator('input#password')
    await expect(input).toBeVisible()
    const label = page.locator('label[for="password"]')
    await expect(label).toBeVisible()
  })
})
