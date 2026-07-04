import { test, expect } from '@playwright/test'

// Smoke test do MVP: renderização das telas autenticadas. A sessão vem do
// projeto `setup` (tests/auth.setup.ts) via storageState — sem repetir login.

test('dashboard mostra as áreas', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page.getByText(/comece por aqui/i)).toBeVisible()
  await expect(page.getByText(/Biblioteca de Micro-Desafios/i).first()).toBeVisible()
})

test('diagnóstico completa e mostra um resultado', async ({ page }) => {
  await page.goto('/diagnostico')
  const respostas = ['Ex', 'Próximo', 'Quase sempre eu', 'Sim', 'Não', 'Não', 'Não', 'Reconquistar']
  for (const label of respostas) {
    await page.getByRole('button', { name: label, exact: true }).click()
  }
  await expect(page.getByText(/Situação/i).first()).toBeVisible()
})

test('biblioteca lista e abre um micro-desafio', async ({ page }) => {
  await page.goto('/biblioteca')
  await page.getByText('Micro-Desafio da Saudade').click()
  await expect(page).toHaveURL(/\/biblioteca\/saudade/)
  await expect(page.getByText(/Quando não usar/i)).toBeVisible()
  await expect(page.getByText(/Frases prontas/i)).toBeVisible()
})

test('gerador produz frases + orientação + alerta', async ({ page }) => {
  await page.goto('/gerador')
  await page.getByRole('button', { name: /gerar frases/i }).click()
  await expect(page.getByText(/Como enviar/i)).toBeVisible()
  await expect(page.getByText(/O que não fazer/i)).toBeVisible()
})
