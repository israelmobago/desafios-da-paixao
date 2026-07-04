import { test, expect } from '@playwright/test'

// User stories de autenticação e controle de acesso. O login agora é por
// e-mail+senha (magic link fica dormente até haver domínio/SMTP).

test.describe('História: visitante sem sessão não acessa área de membros', () => {
  const protectedRoutes = [
    '/dashboard',
    '/admin/usuarios',
  ]

  for (const route of protectedRoutes) {
    test(`${route} redireciona para /login sem sessão`, async ({ page }) => {
      await page.goto(route)
      await expect(page).toHaveURL(/\/login/)
    })
  }

  test('a raiz / é pública e mostra a landing sem sessão', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('link', { name: /criar conta grátis/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /já tenho conta/i })).toBeVisible()
  })
})

test.describe('História: usuária vê a tela de login por senha', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('/login é público e mostra e-mail, senha e botão Entrar', async ({ page }) => {
    await expect(page).toHaveURL(/\/login/)
    await expect(page.getByLabel(/e-mail/i)).toBeVisible()
    await expect(page.getByLabel(/senha/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /entrar/i })).toBeVisible()
  })

  test('não expõe mais o fluxo de magic link', async ({ page }) => {
    await expect(page.getByText(/link por e-mail/i)).toHaveCount(0)
    await expect(page.getByText(/verifique seu e-mail/i)).toHaveCount(0)
  })
})

test.describe('História: validação impede submissões inválidas no login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('campos vazios bloqueiam o envio (permanece em /login)', async ({ page }) => {
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page).toHaveURL(/\/login/)
  })

  test('e-mail inválido bloqueia o envio', async ({ page }) => {
    await page.getByLabel(/e-mail/i).fill('invalido')
    await page.getByLabel(/senha/i).fill('senha1234')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page).toHaveURL(/\/login/)
  })

  test('senha curta demais bloqueia o envio', async ({ page }) => {
    await page.getByLabel(/e-mail/i).fill('user@example.com')
    await page.getByLabel(/senha/i).fill('curta')
    await page.getByRole('button', { name: /entrar/i }).click()
    await expect(page).toHaveURL(/\/login/)
  })
})
