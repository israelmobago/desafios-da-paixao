# User Stories

## Formato

```markdown
## US-XXX: [título curto]

**Como** [persona],
**quero** [ação],
**para** [benefício].

### Critérios de aceitação
- [ ] Dado [contexto], quando [ação], então [resultado]

### Definição de pronto (DoD)
- [ ] Teste Vitest cobrindo a lógica pura
- [ ] Teste E2E Playwright cobrindo caminho feliz + erro principal
- [ ] PR verde no CI → mergeado no main
```

## Workflow TDD com User Stories (Regra 5 do CLAUDE.md)

```
Story escrita
  → 1. Criar acceptance test Playwright (RED — falha pois feature não existe)
  → 2. Escrever tipos TypeScript (contrato de dados)
  → 3. Escrever testes Vitest da função pura (RED)
  → 4. Implementar função pura em src/lib/ (GREEN)
  → 5. Conectar ao Server Action / Route Handler
  → 6. Playwright passa (GREEN)
  → 7. PR → merge main
```

**A story é DONE quando o Playwright E2E passa no CI.**

## Personas

- **Usuário**: define aqui a persona principal do seu app
- **Admin**: equipe interna, acessa via `ADMIN_EMAIL`

## Stories

| ID | Título | Status |
|----|--------|--------|
| — | (adicione suas stories aqui) | — |
