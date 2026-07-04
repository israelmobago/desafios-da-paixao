# 8D Boilerplate

Boilerplate para novos apps. Next.js 16 (App Router) + TypeScript strict, Supabase Auth
(e-mail+senha e magic link), Prisma/PostgreSQL, Tailwind + shadcn/ui, deploy na Vercel.

Vem pronto com: login, middleware de rotas protegidas, admin de usuários, design system
(dark mode + glass), testes (Vitest + Playwright), CI e as skills/metodologia do Claude Code
descritas em `CLAUDE.md`. O dashboard é um placeholder — construa suas features em cima dele.

## Stack

Next.js 16 · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui · Supabase Auth ·
Prisma + PostgreSQL · Vitest + Playwright · pnpm 10 / Node 22.

## Setup local

```bash
pnpm install
cp .env.local.example .env.local   # preencher os valores (ver abaixo)
pnpm prisma generate
pnpm prisma migrate deploy          # aplica migrations no banco configurado
pnpm dev                            # http://localhost:3000
```

### Variáveis de ambiente

Ver `.env.local.example`. Resumo:

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Cliente Supabase (público) |
| `SUPABASE_SERVICE_ROLE_KEY` | Painel admin (criar/deletar usuários), server-only |
| `DATABASE_URL` (pooler 6543) / `DIRECT_URL` (5432) | Prisma runtime / migrate |
| `NEXT_PUBLIC_APP_URL` | Base URL para redirect do magic link |
| `ADMIN_EMAIL` | E-mail com acesso ao atalho de admin (server-only) |

Dev com Supabase local: `npx supabase start` (e-mails em http://localhost:54324).

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento (Turbopack) |
| `pnpm build` / `pnpm start` | Build e serve de produção |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc --noEmit` |
| `pnpm test` / `pnpm test:watch` / `pnpm test:coverage` | Vitest |
| `pnpm test:e2e` | Playwright (Chromium + mobile) |
| `pnpm seed:dev` | Cria o usuário admin de desenvolvimento |

## Rotas

`/login` (entrada pública) · `/dashboard` (placeholder) · `/admin/usuarios`. O middleware
protege tudo exceto `/login`, `/auth/callback` e `/api/auth/send-link`.

## Deploy (Vercel)

1. Conectar o repositório à Vercel.
2. Configurar todas as variáveis de ambiente do projeto.
3. Build command `pnpm build`; migrations aplicadas via `pnpm prisma migrate deploy` no pipeline.
4. CI (`.github/workflows/ci.yml`) roda lint, typecheck, testes, build, `pnpm audit` e Semgrep —
   main sempre verde é condição de merge.

## Metodologia

TDD (Vitest antes da implementação), small releases, um commit por responsabilidade.
Lógica de negócio pura em `src/lib/`; acesso a dados/auth em Server Actions, Route Handlers e
`src/server/`. Ver `CLAUDE.md` para as regras de ouro.

## Como iniciar um app a partir deste boilerplate

1. Ajuste `name` em `package.json` para o nome do novo app.
2. Ajuste `project_id` em `supabase/config.toml` e crie/conecte um projeto Supabase novo.
3. Substitua o model `Example` (placeholder) em `prisma/schema.prisma` pelos seus e rode
   `pnpm prisma migrate dev --name init`.
4. Atualize o título em `CLAUDE.md` e o texto do `Wordmark` (`src/components/ui/wordmark.tsx`).
5. Adicione rotas/features seguindo a metodologia TDD descrita em `CLAUDE.md`.
