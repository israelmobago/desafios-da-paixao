# US-002 — Cadastro grátis auto-confirmado
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Criar minha conta grátis na hora, já entrando no app, sem precisar confirmar e-mail nem esperar
link de ativação.

## 2. Como
Tela pública `/cadastro` com formulário validado por Zod nas fronteiras (`parseFormData`). A conta
é criada já confirmada via service role (`enable_confirmations=false`), com consentimento explícito
(privacidade/termos). Erros de validação voltam como `ActionResult` amigável.

## 3. O que NÃO quero
- Fluxo de confirmação por e-mail (não há Resend/SMTP).
- Aceitar cadastro sem o consentimento marcado.
- Validar dados dentro da Server Action sem passar pelo schema Zod central.

## 4. Como validar
- [ ] Dado dados válidos + consentimento, quando envia o cadastro, então a conta é criada já confirmada e a usuária entra no app.
- [ ] Dado e-mail já existente, quando tenta cadastrar, então vê erro claro sem quebrar.
- [ ] Dado campo inválido (e-mail malformado / senha curta), quando envia, então o schema Zod barra com mensagem no campo.

## Rastreabilidade
- Lógica pura: `src/lib/validation.ts` (+ `validation.test.ts`), `src/lib/action-result.ts`
- Tela: `src/app/cadastro/`
- E2E: `tests/signup-delete.spec.ts`
