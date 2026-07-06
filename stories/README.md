# User Stories

Catálogo das histórias do **Desafios da Paixão**. Toda feature/tarefa nova começa por uma
história aqui (Passo 0 / Regra 0), **antes** de tipos e testes. Use a skill `/user-story` para
escrever cada uma.

## Formato — 4 blocos Akita

Um arquivo por história em `stories/US-NNN-<slug>.md`. O formato ("Eu como usuária…") nunca
importa; o que importa é a **qualidade do enunciado**. Contexto de domínio se **verbaliza** —
não se gera por osmose.

```markdown
# US-NNN — <título>
**Status:** shipped (main) · planned
**Persona:** Usuária · Admin

## 1. O que quero
<uma frase de valor, no domínio real>

## 2. Como
<abordagem/fluxo — telas, lógica pura em src/lib, dados em src/server>

## 3. O que NÃO quero
<escopo negativo + guardrail de marca quando aplicável>

## 4. Como validar   (← vira os testes do Passo 2 do TDD)
- [ ] Dado <contexto>, quando <ação>, então <resultado>

## Rastreabilidade
- Conteúdo: src/content/<x>.ts
- Lógica pura: src/lib/<x>.ts (+ <x>.test.ts)
- Tela: src/app/(app)/<rota>/
- E2E: tests/<x>.spec.ts   (ou "a criar" nas planned)
```

**O bloco 4 vira os testes.** Se não dá para escrever o bloco 4, o problema ainda não foi
entendido. A história é **DONE** quando os testes derivados do bloco 4 passam no CI e o PR
mergeia no `main`.

## Workflow TDD com User Stories (Regra 5 do CLAUDE.md)

```
0. História em 4 blocos (este arquivo)                       ← gate (/user-story)
1. Tipos TypeScript (contrato de dados)
2. Testes Vitest (Red) — derivados do bloco 4
3. Função pura em src/lib/ (Green)
4. Refatorar sem quebrar testes
5. Conectar à infra (Server Action / Route Handler / componente)
6. E2E Playwright se houver UI
7. PR + merge ao main — CI verde é condição, não opcional
```

## Personas

- **Usuária** — mulher buscando se comunicar com mais **segurança, leveza e estratégia** em
  situações amorosas (ex, ficante, namorado, marido, crush). É quem usa diagnóstico, biblioteca,
  gerador, checklist, diário, plano e trilhas. Guardrail de marca: o app ensina **estratégia,
  não manipulação** — em sinal vermelho (bloqueio, pedido de espaço, comprometido com outra
  pessoa, desrespeito), a orientação é sempre **não insistir**.
- **Admin** — equipe interna, acessa via `ADMIN_EMAIL`. Cria e deleta usuários (service role).

## Stories

| ID | Título | Status | Arquivo |
|----|--------|--------|---------|
| US-001 | Login por e-mail+senha | shipped | [US-001-login.md](US-001-login.md) |
| US-002 | Cadastro grátis auto-confirmado | shipped | [US-002-cadastro.md](US-002-cadastro.md) |
| US-003 | Exclusão de conta (LGPD) | shipped | [US-003-exclusao-conta.md](US-003-exclusao-conta.md) |
| US-004 | Home "Comece por aqui" | shipped | [US-004-dashboard.md](US-004-dashboard.md) |
| US-005 | Diagnóstico da situação | shipped | [US-005-diagnostico.md](US-005-diagnostico.md) |
| US-006 | Biblioteca de 7 micro-desafios | shipped | [US-006-biblioteca.md](US-006-biblioteca.md) |
| US-007 | Gerador de frases | shipped | [US-007-gerador.md](US-007-gerador.md) |
| US-008 | Checklist antes de enviar | shipped | [US-008-checklist.md](US-008-checklist.md) |
| US-009 | Diário de reciprocidade | shipped | [US-009-diario.md](US-009-diario.md) |
| US-010 | Plano de 7 dias | shipped | [US-010-plano.md](US-010-plano.md) |
| US-011 | Trilhas por situação | shipped | [US-011-trilhas.md](US-011-trilhas.md) |
| US-012 | Admin: criar/deletar usuários | shipped | [US-012-admin-usuarios.md](US-012-admin-usuarios.md) |
| US-013 | Aulas em vídeo (Slice D) | parcial (máquina no main, aguarda vídeos reais) | [US-013-aulas-video.md](US-013-aulas-video.md) |
| US-014 | Navegação mobile + polish (Slice F) | shipped | [US-014-nav-polish.md](US-014-nav-polish.md) |
| US-015 | Landing pública `/` | shipped | [US-015-landing.md](US-015-landing.md) |
| US-016 | Páginas legais (privacidade + termos) | shipped | [US-016-legais.md](US-016-legais.md) |
| US-017 | FAQ | shipped | [US-017-faq.md](US-017-faq.md) |
| US-018 | Bônus / materiais extras | shipped | [US-018-bonus.md](US-018-bonus.md) |
| US-019 | Recuperação de senha | parcial (sem e-mail: PR #15; auto-reset por e-mail aguarda SMTP) | [US-019-recuperacao-senha.md](US-019-recuperacao-senha.md) |
| US-020 | Assinatura + paywall + webhook (Fase 6) | planned | [US-020-assinatura-pagamento.md](US-020-assinatura-pagamento.md) |

Com US-001..020 o catálogo cobre o produto inteiro — do que já está no ar até a área paga (Fase 6).

## Fora do catálogo — infra/ops (não são user stories)

Estes itens do roadmap são **tarefas técnicas**, não histórias de valor de usuária/admin. Ficam
fora de `stories/` de propósito; o desenho e o acompanhamento vivem no roadmap
(`~/.claude/plans/app-desafios-da-structured-cosmos.md`, seções numeradas):

- **Observabilidade** — Sentry (com scrubbing de PII, §21) + analytics leve para funil (§4).
- **Rate-limit em serverless** — `src/lib/rate-limit.ts` usa `Map()` por instância; store
  compartilhado (Upstash/Postgres) ou assumir best-effort (§14).
- **Conexões Prisma** — pooler PgBouncer (6543, `?pgbouncer=true&connection_limit=1`) + `DIRECT_URL`
  para migrations (§15).
- **CSP** — `frame-src` (vídeo) e `connect-src` (Sentry/analytics/checkout) por feature que puxa
  terceiros (§16).
- **Ambientes** — local/preview/prod separados; Supabase branching no preview; migrations
  forward-only/expand-contract (§20).
