import { test, expect, type Page } from '@playwright/test'

// Fluxos autenticados do painel de admin. Dependem de um usuário admin real no
// Supabase (login por senha não pode ser mockado como as rotas de API). Por isso
// são gated por credenciais de teste — em ambientes sem elas, os testes são
// pulados (skip), nunca falham por falta de infra.
//
// Para rodar localmente/CI com auth real, defina no ambiente:
//   E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD           (admin de teste)
//   E2E_USER_EMAIL,  E2E_USER_PASSWORD  (opcional) (usuário comum de teste)

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD
const USER_EMAIL = process.env.E2E_USER_EMAIL
const USER_PASSWORD = process.env.E2E_USER_PASSWORD

async function loginByPassword(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.getByLabel(/e-mail/i).fill(email)
  await page.getByLabel(/senha/i).fill(password)
  await page.getByRole('button', { name: /entrar/i }).click()
  await expect(page).not.toHaveURL(/\/login/)
}

test.describe('História: admin entra sem e-mail e gerencia usuários', () => {
  test.skip(!ADMIN_EMAIL || !ADMIN_PASSWORD, 'requer E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD')

  test('admin faz login por senha e chega ao dashboard', async ({ page }) => {
    await loginByPassword(page, ADMIN_EMAIL!, ADMIN_PASSWORD!)
    await expect(page).toHaveURL(/\/dashboard/)
  })

  test('admin abre "Usuários" pelo menu e vê o painel', async ({ page }) => {
    await loginByPassword(page, ADMIN_EMAIL!, ADMIN_PASSWORD!)
    await page.getByRole('button', { name: /menu do usuário/i }).click()
    await page.getByRole('link', { name: /usuários/i }).click()
    await expect(page).toHaveURL(/\/admin\/usuarios/)
    await expect(page.getByRole('heading', { name: /^Usuários$/ })).toBeVisible()
    await expect(page.getByText(/criar usuário/i)).toBeVisible()
  })

  test('admin cria e depois deleta um usuário', async ({ page }) => {
    const email = `e2e+${Date.now()}@example.com`
    await loginByPassword(page, ADMIN_EMAIL!, ADMIN_PASSWORD!)
    await page.goto('/admin/usuarios')

    await page.getByLabel(/e-mail/i).fill(email)
    await page.getByLabel(/senha/i).fill('senha-teste-1234')
    await page.getByRole('button', { name: /criar usuário/i }).click()

    await expect(page.getByRole('status')).toContainText(email)
    const row = page.getByRole('listitem').filter({ hasText: email })
    await expect(row).toBeVisible()

    // Deleta (confirma o dialog nativo) e some da lista
    page.once('dialog', (d) => d.accept())
    await row.getByRole('button', { name: /deletar/i }).click()
    await expect(page.getByRole('listitem').filter({ hasText: email })).toHaveCount(0)
  })

  test('admin redefine a senha de um usuário e ela passa a valer no login', async ({ page, browser }) => {
    const email = `e2e-reset+${Date.now()}@example.com`
    const firstPassword = 'senha-inicial-1234'
    const newPassword = 'senha-redefinida-9876'

    await loginByPassword(page, ADMIN_EMAIL!, ADMIN_PASSWORD!)
    await page.goto('/admin/usuarios')

    // Cria o usuário
    await page.getByLabel(/e-mail/i).fill(email)
    await page.getByLabel(/^senha$/i).fill(firstPassword)
    await page.getByRole('button', { name: /criar usuário/i }).click()
    const row = page.getByRole('listitem').filter({ hasText: email })
    await expect(row).toBeVisible()

    // Redefine a senha pela linha do usuário
    await row.getByRole('button', { name: /redefinir senha/i }).click()
    await row.getByLabel(`Nova senha para ${email}`).fill(newPassword)
    await row.getByRole('button', { name: /salvar/i }).click()
    await expect(row.getByRole('status')).toHaveText(/senha redefinida/i)

    // Em uma sessão separada, o usuário entra com a senha NOVA (não a inicial)
    const userContext = await browser.newContext()
    const userPage = await userContext.newPage()
    await loginByPassword(userPage, email, newPassword)
    await expect(userPage).toHaveURL(/\/dashboard/)
    await userContext.close()

    // Cleanup: admin deleta o usuário efêmero
    page.once('dialog', (d) => d.accept())
    await row.getByRole('button', { name: /deletar/i }).click()
    await expect(page.getByRole('listitem').filter({ hasText: email })).toHaveCount(0)
  })

  test('admin não pode deletar a si mesmo (sem botão na própria linha)', async ({ page }) => {
    await loginByPassword(page, ADMIN_EMAIL!, ADMIN_PASSWORD!)
    await page.goto('/admin/usuarios')
    const selfRow = page.getByRole('listitem').filter({ hasText: ADMIN_EMAIL! })
    await expect(selfRow).toContainText(/você/i)
    await expect(selfRow.getByRole('button', { name: /deletar/i })).toHaveCount(0)
  })
})

test.describe('História: usuário comum não acessa o painel de admin', () => {
  test.skip(!USER_EMAIL || !USER_PASSWORD, 'requer E2E_USER_EMAIL / E2E_USER_PASSWORD')

  test('não-admin autenticado é redirecionado ao tentar /admin/usuarios', async ({ page }) => {
    await loginByPassword(page, USER_EMAIL!, USER_PASSWORD!)
    await page.goto('/admin/usuarios')
    await expect(page).not.toHaveURL(/\/admin\/usuarios/)
  })
})
