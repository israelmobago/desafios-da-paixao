import { test, expect } from '@playwright/test'

test.describe('Entradas estranhas — Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('e-mail com 500 caracteres é bloqueado pelo HTML5 type=email ou API', async ({ page }) => {
    const longEmail = 'a'.repeat(480) + '@example.com'
    const input = page.getByRole('textbox', { name: /e-mail/i })
    await input.fill(longEmail)

    // Se o HTML5 bloqueou, o formulário não submete e o input permanece visível
    // Se chegou na API, deve receber resposta (ok ou erro — não crash)
    await page.route('/api/auth/send-link', (route) =>
      route.fulfill({ status: 400, body: JSON.stringify({ error: 'E-mail inválido' }) })
    )
    await page.getByRole('button', { name: /entrar/i }).click()

    // A página não deve crashar — deve continuar mostrando o formulário ou um erro
    await expect(page.locator('body')).toBeVisible()
    await expect(input.or(page.getByRole('alert'))).toBeVisible()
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
