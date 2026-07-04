# Desafios da Paixão

App de micro-desafios de conversa que ensina mulheres a se comunicarem com mais segurança,
leveza e estratégia em situações amorosas — sem cobrança, humilhação ou joguinhos destrutivos.

Construído sobre o 8D Boilerplate: Next.js 16 (App Router) + TypeScript strict, Supabase Auth
(e-mail+senha), Prisma/PostgreSQL, Tailwind + shadcn/ui.

## MVP atual

| Área | Rota | O que faz |
|---|---|---|
| Comece por aqui | `/dashboard` | Home com as áreas do app (as demais ficam "em breve") |
| Diagnóstico da Situação | `/diagnostico` | Questionário → classifica verde / amarelo / vermelho |
| Biblioteca de Micro-Desafios | `/biblioteca` + `/biblioteca/[slug]` | Os 7 micro-desafios, com passo a passo e frases prontas |
| Gerador de Frases | `/gerador` | Situação × estado × objetivo × tom → 3 frases + orientação + alerta |

Conteúdo do curso é estático e tipado em `src/content/`. A lógica pura (classificação do
diagnóstico e seleção de frases) fica em `src/lib/` com testes Vitest. Login aberto/grátis:
qualquer usuário autenticado acessa tudo, sem paywall.

## Stack

Next.js 16 · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui · Supabase Auth ·
Prisma + PostgreSQL · Vitest + Playwright · pnpm 10 / Node 22.

## Setup local

```bash
pnpm install
cp .env.local.example .env.local   # já vem com os defaults do Supabase local
npx supabase start                  # sobe o Supabase local
pnpm dev                            # http://localhost:3000
```

Login é por **e-mail+senha**. Crie o primeiro usuário (admin, já confirmado) com
`pnpm seed:dev`; depois novos usuários podem ser criados em `/admin/usuarios`.

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento (Turbopack) |
| `pnpm build` / `pnpm start` | Build e serve de produção |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc --noEmit` |
| `pnpm test` / `pnpm test:watch` / `pnpm test:coverage` | Vitest |
| `pnpm test:e2e` | Playwright (Chromium + mobile) |

## Testes E2E (Playwright)

```bash
pnpm seed:dev        # garante o admin (admin@admin.com / admin1234)
pnpm test:e2e        # sobe o build de produção e roda os testes
```

Os testes rodam contra `pnpm build && pnpm start` (sem compilação sob demanda do dev, que
estoura o timeout na 1ª server action). O login é feito uma vez em `tests/auth.setup.ts` e a
sessão é reusada via `storageState` (evita rate limit).

Em ambientes sandbox sem root (ex.: WSL) o Chromium pode faltar libs de sistema NSS/NSPR
(`libnspr4.so`, `libnss3.so`). Extraia-as localmente e o `playwright.config.ts` as adiciona
ao `LD_LIBRARY_PATH` automaticamente:

```bash
mkdir -p ~/.cache/playwright-sysdeps && cd ~/.cache/playwright-sysdeps
curl -sO http://archive.ubuntu.com/ubuntu/pool/main/n/nspr/libnspr4_4.35-1.1build1_amd64.deb
curl -sO http://archive.ubuntu.com/ubuntu/pool/main/n/nss/libnss3_3.98-1build1_amd64.deb
for d in *.deb; do dpkg -x "$d" root; done
```

## Próximas iterações (fora do MVP)

Diário de Reciprocidade, Checklist antes de enviar, Plano de 7 dias, Trilhas por situação,
Fundamentos e Segurança Emocional. A home já lista esses itens como "em breve".

## Metodologia

TDD (Vitest antes da implementação), lógica de negócio pura em `src/lib/`, acesso a dados/auth
em Server Actions e Route Handlers. Ver `CLAUDE.md` para as regras de ouro.
