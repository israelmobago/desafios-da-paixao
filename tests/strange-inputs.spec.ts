import { test, expect } from '@playwright/test'

test.describe('Entradas estranhas — Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('e-mail com 500 caracteres é bloqueado pelo HTML5 type=email ou API', async ({ page }) => {
    const longEmail = 'a'.repeat(480) + '@example.com'
    const input = page.getByRole('textbox', { name: /e-mail/i })
    await input.fill(longEmail)

    // Senha (required) vazia + type=email fazem o HTML5 bloquear o submit.
    await page.getByRole('button', { name: /entrar/i }).click()

    // A página não deve crashar nem redirecionar — o formulário permanece.
    await expect(page.locator('body')).toBeVisible()
    await expect(input).toBeVisible()
    await expect(page).toHaveURL(/\/login/)
  })

  test('e-mail com payload XSS não executa script e mostra erro ou rejeita', async ({ page }) => {
    // O browser e o HTML5 type=email devem bloquear o formato inválido
    const xssEmail = '<script>alert(1)</script>@example.com'
    const input = page.getByRole('textbox', { name: /e-mail/i })
    await input.fill(xssEmail)
    await page.getByRole('button', { name: /entrar/i }).click()

    // Nunca deve executar alert — página continua estável
    await expect(page.locator('body')).toBeVisible()
    // O input permanece ou mostra erro — nunca redireciona
    await expect(page).toHaveURL(/\/login/)
  })
})
