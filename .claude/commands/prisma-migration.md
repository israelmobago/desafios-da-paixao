---
description: Schema Prisma + migration segura
---

Antes de rodar qualquer migration, siga este checklist:

**Schema (`prisma/schema.prisma`):**

O boilerplate vem com um model `Example` de placeholder (o Prisma Client não gera sem
nenhum model). Substitua por seus models reais seguindo o padrão:

```prisma
model Example {
  id        String   @id @default(cuid())
  userId    String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**Checklist antes de `prisma migrate dev`:**
- [ ] `DATABASE_URL` aponta para Supabase local (`localhost:54322`) em desenvolvimento?
- [ ] `DIRECT_URL` configurado (necessário para migrations com pgbouncer)?
- [ ] `prisma generate` roda sem erros?
- [ ] Migration tem nome descritivo (ex: `add_example_model`)?

**Nunca em produção:**
- [ ] `prisma migrate deploy` (não `dev`) em produção
- [ ] Nunca `prisma db push` em produção (sem histórico de migration)
- [ ] Nunca `supabase db reset` (apaga dados)

**Validação:**
```bash
pnpm prisma generate && pnpm typecheck
```

Fonte: skill de migrations do boilerplate + Akita: "segurança como infraestrutura"
