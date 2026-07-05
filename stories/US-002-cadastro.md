# US-002 — Cadastro grátis auto-confirmado
**Status:** shipped (main)
**Persona:** Visitante → Usuária
**Épico:** Acesso & conta · **Fase:** 1
**Prioridade:** Alta (é a conversão: sem cadastro não há uso)

## Contexto
O lançamento é **grátis** e sem confirmação de e-mail (`enable_confirmations=false`), porque não há
SMTP próprio (§ roadmap). O cadastro precisa criar a conta **já confirmada** na hora, com
consentimento LGPD explícito (o app trata dado sensível — [[US-016-legais]]) e proteção mínima
contra abuso de signup aberto.

## 1. O que quero
Como visitante, quero **criar minha conta grátis na hora** — já entrando no app, sem confirmar
e-mail nem esperar link de ativação — aceitando privacidade/termos, para começar a usar
imediatamente.

## 2. Como
Tela pública `/cadastro`. A **Server Action** fina valida os campos por **Zod na fronteira**
(`parseFormData` em `src/lib/validation.ts`) e devolve `ActionResult` (`ok`/`err`) amigável. A
conta é criada **já confirmada** via **service role** do Supabase, exigindo **consentimento
marcado** (referencia [[US-016-legais]]). Anti-abuso: `checkRateLimit` (`src/lib/rate-limit.ts`,
best-effort — ver nota de infra do README) na Action. Sucesso → sessão iniciada e redirect ao
dashboard.

## 3. O que NÃO quero
- Fluxo de confirmação por e-mail (não há Resend/SMTP).
- Aceitar cadastro sem o consentimento marcado.
- Validar dados **dentro** da Action sem passar pelo schema Zod central.
- Coletar mais PII do que o necessário (minimização LGPD — só e-mail+senha).
- Revelar de forma explorável se um e-mail já existe (evitar enumeração de usuárias).

## 4. Como validar
- [ ] Dado dados válidos + consentimento, quando envio, então a conta nasce confirmada e entro no app.
- [ ] Dado consentimento **não** marcado, quando envio, então o cadastro é barrado com aviso.
- [ ] Dado e-mail já existente, quando tento cadastrar, então vejo erro claro sem quebrar.
- [ ] Dado campo inválido (e-mail malformado / senha curta), quando envio, então o schema Zod barra com mensagem no campo.
- [ ] Dado muitas tentativas seguidas, quando estouro o limite, então `checkRateLimit` bloqueia (best-effort).

## Definição de Pronto (DoD)
- [ ] Schema Zod do cadastro testado (`validation.test.ts`); Action devolve `ActionResult`.
- [ ] E2E cobre cadastro feliz + campo inválido (`signup-delete.spec.ts`).
- [ ] Consentimento LGPD referenciando [[US-016-legais]].
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Lógica pura: `src/lib/validation.ts` (+ `validation.test.ts`), `src/lib/action-result.ts`, `src/lib/rate-limit.ts` (+ `rate-limit.test.ts`)
- Tela/Action: `src/app/cadastro/`
- E2E: `tests/signup-delete.spec.ts`
- Relacionadas: [[US-001-login]], [[US-003-exclusao-conta]], [[US-016-legais]], [[US-020-assinatura-pagamento]] (grátis → pago)
