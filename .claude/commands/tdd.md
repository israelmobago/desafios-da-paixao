---
description: TDD — Red→Green→Refactor com Vitest e Playwright
---

Para qualquer feature nova, siga o ciclo TDD:

**1. RED — escreva o teste que falha:**

Para lógica de negócio (Vitest):
```bash
# arquivo: src/lib/[feature].test.ts
pnpm test -- [feature]  # deve falhar aqui
```

Para fluxos de usuário (Playwright):
```bash
# arquivo: tests/[feature].spec.ts
pnpm exec playwright test tests/[feature].spec.ts  # deve falhar aqui
```

**2. GREEN — implementação mínima para passar:**
- Sem otimizações
- Sem abstrações prematuras (Malleable Software)
- O mais simples que funciona

**3. REFACTOR — limpar mantendo os testes verdes:**
- Funções ≤ 20 linhas
- Arquivos ≤ 500 linhas
- Nomes grep-friendly
- Sem `any` no TypeScript

**Meta de coverage:**
- Lógica pura em `src/lib/` que é crítica para o negócio ou segurança — 100%
- Route handlers/actions que tocam auth ou dinheiro — 100%
- Demais — ≥ 80%

**Rodar antes de commitar:**
```bash
pnpm test && pnpm exec playwright test
```

Fonte: Akita — "test-to-code ratio alto é o que permite iteração segura"
