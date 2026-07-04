---
description: Pré-commit checklist
---

Antes de qualquer commit, rodar:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

**Checklist humano:**
- [ ] O commit tem um único propósito? (`feat`, `fix`, `refactor`, `test`, `chore` — não misturar)
- [ ] Nenhum `console.log` ou `debugger` no código
- [ ] Nenhuma credencial, token, ou URL de produção hardcoded
- [ ] Nenhum arquivo `.env.local` no staging
- [ ] O commit pode ser revertido sem quebrar outros?

**Conventional Commits:**
- `feat(escopo): ...` — nova funcionalidade
- `fix(escopo): ...` — correção de bug
- `refactor(escopo): ...` — mudança sem alterar comportamento
- `test(escopo): ...` — só testes
- `chore(escopo): ...` — tooling/config/deps
- `docs(escopo): ...` — documentação

Se algum check falhar: não commitar. Corrigir e rodar novamente.

Fonte: Akita — "todo commit passa CI e pode ser deployed independentemente"
