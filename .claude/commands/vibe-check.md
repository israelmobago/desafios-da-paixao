---
description: Assessment do estado atual do projeto
---

Avalie onde estamos no projeto:

**Infra do boilerplate (deve estar presente desde o início):**
- [ ] Auth Supabase + middleware protegendo rotas
- [ ] Admin de usuários
- [ ] Design system (tokens, dark mode) aplicado nas telas novas
- [ ] CI verde (`.github/workflows/ci.yml`)

**Progresso das suas features:**
- Liste as features específicas do app e o estado de cada uma (spec → red → green → refactor → shipped)

**Saúde do código:**
- [ ] CI passando? (`pnpm lint && pnpm typecheck && pnpm test && pnpm build`)
- [ ] Coverage da lógica de negócio crítica ≥ 100%?
- [ ] Algum arquivo com mais de 500 linhas?
- [ ] Alguma função com mais de 20 linhas?
- [ ] Algum `any` no TypeScript?
- [ ] Algum secret hardcoded?

**XP Practices:**
- [ ] Testes escritos antes ou junto com a implementação?
- [ ] Commits pequenos e focados (não mega-commits)?
- [ ] Refactoring após cada feature?
- [ ] AI decidindo arquitetura sozinha? (não deve acontecer)

Para cada item vermelho: descreva o problema e a ação corretiva mais simples.

Fonte: Akita — síntese do "Senior Agile Vibe Coder"
