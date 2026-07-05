import { test, expect } from '@playwright/test'

// US-016 — páginas legais (LGPD). Fecha a lacuna de E2E. São públicas (sem auth):
// precisam carregar com título e conteúdo, sem depender de sessão.

test('/privacidade é pública e mostra a política com título', async ({ page }) => {
  await page.goto('/privacidade')
  await expect(page).toHaveTitle(/política de privacidade/i)
  await expect(page.getByRole('heading', { name: 'Política de Privacidade', level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: /seus direitos \(lgpd\)/i })).toBeVisible()
})

test('/termos é pública e mostra os termos com título', async ({ page }) => {
  await page.goto('/termos')
  await expect(page).toHaveTitle(/termos de uso/i)
  await expect(page.getByRole('heading', { name: 'Termos de Uso', level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: /uso responsável/i })).toBeVisible()
})
