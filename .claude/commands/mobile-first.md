---
description: Checklist mobile-first antes de finalizar qualquer tela
---

Antes de considerar qualquer tela pronta, verificar:

**Layout e tipografia:**
- [ ] Viewport base: 375px (iPhone SE) — testar primeiro
- [ ] Texto corpo: mínimo 16px (sem zoom forçado)
- [ ] Títulos: 20–28px em mobile
- [ ] Line-height: 1.5 para legibilidade em telas pequenas
- [ ] Padding horizontal: mínimo 16px nas laterais

**Interatividade:**
- [ ] Touch targets: mínimo 44×44px (botões, links, checkboxes)
- [ ] Botão de CTA principal: largura full no mobile
- [ ] Formulários: input type correto (`number`, `email`, etc.)
- [ ] Teclado não cobre o campo ativo em iOS

**Acessibilidade:**
- [ ] Contraste WCAG AA (4.5:1 para texto normal)
- [ ] Labels explícitos em todos os inputs
- [ ] Mensagens de erro visíveis e descritivas (`role="alert"`)

**Teste final:**
```bash
pnpm exec playwright test --project=mobile-chrome
```
Testar fluxo completo em viewport 375×812.

Fonte: skill de mobile-first do boilerplate
