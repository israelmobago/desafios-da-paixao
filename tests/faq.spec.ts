import { test, expect } from '@playwright/test'

// US-017 — FAQ pública. Visitante SEM sessão precisa abrir /faq, ver as perguntas
// e expandir uma para ler a resposta (acordeão <details> acessível).

test('/faq é pública e mostra as perguntas', async ({ page }) => {
  await page.goto('/faq')
  await expect(page).toHaveTitle(/perguntas frequentes/i)
  await expect(page.getByRole('heading', { name: 'Perguntas frequentes', level: 1 })).toBeVisible()
  await expect(page.getByText('O que é o Desafios da Paixão?')).toBeVisible()
})

test('expandir uma pergunta revela a resposta', async ({ page }) => {
  await page.goto('/faq')

  const guardrail = page.getByText('E quando eu NÃO devo insistir?')
  await expect(guardrail).toBeVisible()

  // Fechada: a resposta ainda não está visível.
  const resposta = page.getByText(/insistir não é estratégia/i)
  await expect(resposta).toBeHidden()

  // Abre o acordeão e a resposta aparece (guardrail: estratégia ≠ manipulação).
  await guardrail.click()
  await expect(resposta).toBeVisible()
})
