# US-019 — Recuperação de senha
**Status:** parcial — recuperação **sem e-mail** entregue (PR #15: reset pelo admin em `/admin/usuarios` + troca logada em `/conta`); auto-reset por e-mail (Etapa B) aguarda SMTP
**Persona:** Usuária
**Épico:** Acesso & conta · **Fase:** paga/futura (§8 do roadmap)
**Prioridade:** Alta quando houver e-mail (hoje é risco de produto conhecido e assumido)

## Contexto
O auto-cadastro é **sem confirmação de e-mail** (`enable_confirmations=false`) e o projeto **não
tem domínio/SMTP próprio** (magic link foi removido — [[auth-email-senha-sem-magic-link]]). Efeito
colateral (§8): quem **esquece a senha fica travada** — hoje só o admin consegue resetar via
`/admin/usuarios`. Esta história cobre (a) tornar a limitação **explícita e amável** agora e (b) o
fluxo real de auto-reset quando houver e-mail transacional (ex.: Resend), na fase paga.

## 1. O que quero
Como usuária que esqueceu a senha, quero um caminho claro para **recuperar o acesso** — idealmente
um "Esqueci minha senha" que me envie um link de redefinição por e-mail — para voltar a entrar sem
depender de contato manual com o suporte.

## 2. Como
Entrega em **duas etapas** (small releases):

**Etapa A — Mitigação sem e-mail (pode entrar já):**
- No `/login`, um link **"Esqueci minha senha"** que leva a uma página/estado explicando a
  limitação atual e orientando o contato com o suporte (mensagem honesta, tom de marca).
- `/admin/usuarios` (US-012) já permite ao admin resetar/reprovisionar — documentar esse caminho.

**Etapa B — Auto-reset por e-mail (fase paga, quando houver SMTP):**
- Injeção de dependência (Regra 3): um **`PasswordResetMailer`** (porta) passado por parâmetro;
  implementação real com Resend vive em `src/server/`, **nunca** em `src/lib/`.
- Fluxo Supabase Auth de recovery: página `/recuperar-senha` (solicitar) → e-mail com link →
  `/redefinir-senha` (nova senha). Ambas públicas → adicionar a `PUBLIC_PATHS`.
- **Lógica pura testável:** validação da nova senha e do formulário em `src/lib/validation.ts`
  (schema Zod reusado), e qualquer regra de token/expiração como função pura.
- **Anti-abuso:** aplicar `checkRateLimit` (`src/lib/rate-limit.ts`) na solicitação de reset
  (ciente da limitação serverless — ver nota de infra do README).

## 3. O que NÃO quero
- Prometer reset por e-mail **antes** de existir SMTP — a Etapa A diz a verdade (sem link mágico).
- Ler config de e-mail/segredo dentro de `src/lib/` (Regra 3 — mailer entra por injeção; `src/lib`
  não importa Resend/fetch/Supabase).
- Vazar se um e-mail existe ou não (resposta neutra: "se houver conta, enviaremos o link") — evita
  enumeração de usuárias.
- Link de redefinição sem expiração/uso único.
- Reintroduzir magic link como método de **login** (removido por decisão — isto é só recovery).

## 4. Como validar   (testes a criar — bloco vira os Red)
**Etapa A:**
- [ ] Dado o `/login`, quando procuro recuperar acesso, então há "Esqueci minha senha" com orientação clara sobre a limitação atual.
- [ ] Dado que não há SMTP, quando leio a página, então ela **não** promete e-mail automático.

**Etapa B (com e-mail):**
- [ ] Dado um e-mail cadastrado, quando solicito reset, então um link de redefinição é enviado (mailer injetado é chamado uma vez).
- [ ] Dado um e-mail **não** cadastrado, quando solicito reset, então recebo a **mesma** resposta neutra (sem revelar existência).
- [ ] Dado um link válido, quando defino uma nova senha válida, então consigo logar com ela.
- [ ] Dado uma nova senha inválida (curta), quando envio, então o schema Zod barra com mensagem no campo.
- [ ] Dado um link expirado/já usado, quando tento redefinir, então recebo erro claro e não troco a senha.
- [ ] Dado muitas solicitações seguidas, quando estouro o limite, então `checkRateLimit` bloqueia (best-effort).

## Definição de Pronto (DoD)
- [ ] Etapa A entregue e honesta (sem prometer e-mail) — pode mergear independente da B.
- [ ] Etapa B: mailer por injeção; `src/lib` puro; rotas de recovery em `PUBLIC_PATHS`; E2E do fluxo feliz + link inválido.
- [ ] Decisão de provedor de e-mail (Resend?) registrada; segredo em env central.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Login/link: `src/app/login/`
- Validação: `src/lib/validation.ts` (schema da nova senha, + `validation.test.ts`)
- Anti-abuso: `src/lib/rate-limit.ts` (+ `rate-limit.test.ts`)
- Infra futura: mailer em `src/server/` (Resend, injetado), rotas `/recuperar-senha` + `/redefinir-senha` (a criar), `PUBLIC_PATHS` em `src/lib/middleware-action.ts`
- Admin (mitigação atual): [[US-012-admin-usuarios]]
- Relacionadas: [[US-001-login]], [[auth-email-senha-sem-magic-link]]
- Dependência externa: domínio + provedor de e-mail transacional (bloqueia a Etapa B).
