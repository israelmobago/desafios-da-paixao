---
description: Scaffold Next.js in-place com a stack completa deste boilerplate
---

Use esta sequência quando estiver criando um app novo do zero com esta mesma stack
(o boilerplate em si já vem pronto — este skill é para reproduzir o setup em outro lugar).

**Passo 1 — Next.js in-place:**
```bash
pnpm create next-app . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```
Responder:
- Would you like to use Turbopack? → YES
- (demais perguntas já passadas pelas flags)

**Passo 2 — shadcn/ui:**
```bash
pnpm dlx shadcn@latest init
```
Escolher: New York style, Zinc base color, CSS variables YES.

Adicionar componentes iniciais:
```bash
pnpm dlx shadcn@latest add button card input label badge tabs
```

**Passo 3 — Dependências adicionais:**
```bash
pnpm add @supabase/supabase-js @supabase/ssr prisma @prisma/client
pnpm add -D @types/node vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom playwright @playwright/test
```

**Passo 4 — tsconfig strict:**
Verificar que `tsconfig.json` tem `"strict": true`.

**Passo 5 — Variáveis de ambiente:**
Copiar `.env.local.example` → `.env.local` e preencher `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, `DIRECT_URL`.

**Validação:**
```bash
pnpm lint && pnpm typecheck && pnpm build
```
CI deve ficar verde antes de qualquer commit.

Fonte: skill de scaffold do boilerplate — Akita: "todo commit passa CI"
