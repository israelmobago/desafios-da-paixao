---
description: Spec de qualquer feature antes de implementar
---

Antes de implementar qualquer feature não coberta pelos skills específicos:

**1. Problema**
- Qual necessidade do usuário isso resolve?

**2. Rota/Componente afetado**
- Qual rota nova ou existente do app?
- Qual model Prisma é lido/escrito?

**3. Critérios de aceitação (testáveis com Vitest/Playwright):**
- DADO [contexto] QUANDO [ação] ENTÃO [resultado esperado]
- Mínimo 3 critérios, máximo 6

**4. Fora do escopo:**
- O que explicitamente não faz parte desta feature?
- "Não implementar X até ter Y" (Malleable Software)

**5. Dependências:**
- Precisa de nova migration Prisma? → usar `/prisma-migration` primeiro
- Precisa de nova rota de API? → validar segurança com `/auth-check`

Depois de preencher: começar pelo `/tdd` com os critérios como primeiros testes.

Fonte: Akita — "one-shot prompting is a myth" + "spec before code"
