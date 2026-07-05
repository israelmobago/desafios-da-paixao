import { test, expect } from '@playwright/test'

// US-014 — no celular, TODA rota logada tem que ser alcançável pelo menu. Antes
// do Slice F o bottom-nav mostrava só 5 dos 8 itens (Diário/Plano/Trilhas
// sumiam). Forçamos viewport mobile para o bottom-nav (lg:hidden) aparecer em
// qualquer project. Usuário efêmero por run (mobile projects não têm storageState).
test.use({ viewport: { width: 390, height: 844 } })

const PRIMARIAS = [
  { label: 'Início', href: '/dashboard' },
  { label: 'Diagnóstico', href: '/diagnostico' },
  { label: 'Biblioteca', href: '/biblioteca' },
  { label: 'Gerador', href: '/gerador' },
]
const OVERFLOW = [
  { label: 'Checklist', href: '/checklist' },
  { label: 'Diário', href: '/diario' },
  { label: 'Plano', href: '/plano' },
  { label: 'Trilhas', href: '/trilhas' },
]

async function cadastrarEEntrar(page: import('@playwright/test').Page) {
  const email = `e2e+nav${Date.now()}@test.com`
  await page.goto('/cadastro')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill('senhaForte123')
  await page.locator('#consent').check()
  await page.getByRole('button', { name: /criar conta grátis/i }).click()
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 30000 })
}

test('no mobile, alcança TODAS as rotas logadas pelo menu (incl. Diário/Plano/Trilhas)', async ({ page }) => {
  await cadastrarEEntrar(page)
  const bottomNav = page.getByRole('navigation', { name: 'Navegação principal' })
  await expect(bottomNav).toBeVisible()

  // Rotas primárias: link direto no bottom-nav.
  for (const { label, href } of PRIMARIAS) {
    await page.goto('/dashboard')
    await bottomNav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(new RegExp(href.replace('/', '\\/')))
  }

  // Rotas de overflow: só alcançáveis abrindo o "Mais" — o coração da US-014.
  for (const { label, href } of OVERFLOW) {
    await page.goto('/dashboard')
    await bottomNav.getByRole('button', { name: 'Mais' }).click()
    const sheet = page.getByRole('menu', { name: 'Mais áreas' })
    await expect(sheet).toBeVisible()
    await sheet.getByRole('menuitem', { name: label }).click()
    await expect(page).toHaveURL(new RegExp(href.replace('/', '\\/')))
  }
})

test('alvos de navegação têm ao menos 44×44px', async ({ page }) => {
  await cadastrarEEntrar(page)
  const bottomNav = page.getByRole('navigation', { name: 'Navegação principal' })

  const alvos = [
    ...PRIMARIAS.map((p) => bottomNav.getByRole('link', { name: p.label })),
    bottomNav.getByRole('button', { name: 'Mais' }),
  ]
  for (const alvo of alvos) {
    const box = await alvo.boundingBox()
    expect(box, 'alvo de nav sem boundingBox').not.toBeNull()
    expect(box!.width).toBeGreaterThanOrEqual(44)
    expect(box!.height).toBeGreaterThanOrEqual(44)
  }
})

test('o menu "Mais" é operável por teclado', async ({ page }) => {
  await cadastrarEEntrar(page)
  const bottomNav = page.getByRole('navigation', { name: 'Navegação principal' })
  const mais = bottomNav.getByRole('button', { name: 'Mais' })

  await mais.focus()
  await expect(mais).toBeFocused()
  await expect(mais).toHaveAttribute('aria-expanded', 'false')

  await page.keyboard.press('Enter')
  await expect(mais).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('menu', { name: 'Mais áreas' })).toBeVisible()

  // Esc fecha o sheet.
  await page.keyboard.press('Escape')
  await expect(mais).toHaveAttribute('aria-expanded', 'false')
})
