# US-020 — Assinatura, paywall e webhook de pagamento
**Status:** planned (Fase 6 — produto pago)
**Persona:** Usuária (assina) + Admin (opera) + Sistema (webhook)
**Épico:** Monetização · **Fase:** 6 (futuro)
**Prioridade:** Estratégica — é o marco de "finalização total" (transição grátis → pago)

## Contexto
O app nasce **grátis no lançamento**; a monetização é a Fase 6 do roadmap. Ela exige três coisas
que já foram desenhadas como invariantes ao longo do projeto: um **webhook idempotente** de
pagamento (§19), uma **feature flag** de acesso para virar o modelo sem fork de código (§23), e a
disciplina de **autorização por dono / choke point em `src/server`** (§2). A plataforma de
pagamento ainda **não foi escolhida** — esta história desenha o **contrato**, não o acoplamento.

## 1. O que quero
- Como **usuária**, quero assinar o plano pago e ter acesso liberado à área de membros
  automaticamente após o pagamento, e perder o acesso se a assinatura expirar/for cancelada.
- Como **admin**, quero enxergar/gerir o status de acesso e não depender de mexer no banco na mão.
- Como **sistema**, quero receber as notificações de pagamento da plataforma de forma **confiável e
  idempotente**, sem liberar/cobrar duas vezes por causa de *retries*.

## 2. Como
**Contrato do webhook (o coração):**
- Route Handler **público** `POST /api/webhooks/<plataforma>` — está entre as rotas sem sessão
  (servidores externos não têm cookie; o comentário em `src/lib/middleware-action.ts` já prevê
  isso). Adicionar o caminho a `PUBLIC_PATHS`.
- **Verificação de origem:** validar a assinatura/segredo do provedor (`PAYT_WEBHOOK_SECRET` em env
  central) **antes** de processar — requisição não verificada é rejeitada com 401.
- **Idempotência (§19):** cada evento tem um id; persistir um registro `ProcessedWebhookEvent`
  (ou unique key) e **dedupe** — reprocessar o mesmo evento é no-op. Toda a mutação de acesso roda
  em **transação**.
- **Lógica pura:** o parsing/normalização do payload em evento de domínio (`ativar`/`renovar`/
  `cancelar`/`expirar`) e a decisão de acesso vivem em `src/lib/assinatura.ts` (puro, testado);
  o Route Handler só verifica origem, deriva o evento e delega para `src/server`.

**Modelo de acesso / paywall:**
- Model Prisma `Subscription` (userId, status, plano, `currentPeriodEnd`, timestamps, índices) —
  seguir a disciplina de dados (§5): `@@unique`/índices, `userId` = UUID do `auth.users`.
- **Flag `PAYWALL_ENABLED`** (env, via `src/lib/supabase/config.ts` ou config central) — com ela
  **off**, tudo permanece grátis (lançamento); **on**, as rotas premium exigem assinatura ativa.
- **Choke point (§2):** o gate de acesso premium é uma função de `src/server` que deriva o `userId`
  da sessão (`requireUser`) e checa a assinatura — **nunca** confia em input do cliente.

**Experiência:**
- Página de planos + CTA de assinar (redireciona à plataforma/checkout).
- Estado de "acesso premium" refletido na UI (área de membros liberada/bloqueada com upsell).
- Admin: visão de status de assinatura em `/admin` (estende [[US-012-admin-usuarios]]).

## 3. O que NÃO quero
- **Acoplar a um provider específico agora** (YAGNI/§7): desenhar o contrato genérico; escolher a
  plataforma é decisão aberta. Sem SDK cravado em `src/lib`.
- Liberar/cobrar duas vezes por *retry* do provedor (idempotency key + transação são obrigatórias).
- Processar webhook sem verificar a assinatura/segredo (vetor de fraude).
- Gate de acesso baseado em algo vindo do cliente (só sessão + `src/server`).
- Ler segredo/endpoint de pagamento dentro de `src/lib/` (Regra 3 — entra por env/injeção).
- Logar payload sensível de pagamento (§21 — scrubbing; sem PII/financeiro nos logs).
- Bloquear conteúdo grátis atual quando `PAYWALL_ENABLED=off` (a transição é por flag, sem fork).

## 4. Como validar   (testes a criar — bloco vira os Red)
**Lógica pura (`src/lib/assinatura.ts`):**
- [ ] Dado um payload de "pagamento aprovado", quando normalizo, então gero o evento `ativar` com userId/plano/período corretos.
- [ ] Dado eventos de cancelamento/expiração, quando normalizo, então a decisão de acesso vira "bloquear".
- [ ] Dado `PAYWALL_ENABLED=false`, quando avalio acesso, então **todo** usuário tem acesso (grátis).
- [ ] Dado `PAYWALL_ENABLED=true` + assinatura ativa (período vigente), quando avalio, então acesso liberado; expirada → bloqueado.

**Webhook (`/api/webhooks/...` + `src/server`):**
- [ ] Dado uma requisição com assinatura inválida, quando chega, então responde 401 e não muta nada.
- [ ] Dado o **mesmo** evento entregue 2x (retry), quando processo, então o acesso muda **uma** vez (idempotente/dedupe).
- [ ] Dado um evento de aprovação válido, quando processo, então a `Subscription` do usuário fica ativa (em transação).
- [ ] Dado um evento de cancelamento, quando processo, então o acesso premium é revogado.

**Gate de acesso:**
- [ ] Dado `PAYWALL_ENABLED=true` e usuária **sem** assinatura, quando acessa rota premium, então vê upsell/bloqueio (não o conteúdo).
- [ ] Dado admin, quando abre `/admin`, então vê o status de assinatura dos usuários.

## Definição de Pronto (DoD)
- [ ] Escolha da plataforma de pagamento registrada; segredo em env central; CSP/`connect-src` ajustada se o checkout exigir.
- [ ] Model `Subscription` + `ProcessedWebhookEvent` com migration + drift-check no CI.
- [ ] `src/lib/assinatura.ts` puro e testado (Red→Green) antes do Route Handler.
- [ ] Webhook idempotente com verificação de origem + transação; E2E/integração do fluxo aprovar→liberar e cancelar→bloquear.
- [ ] `PAYWALL_ENABLED` documentada; com off, o produto grátis atual segue intacto.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Lógica pura: `src/lib/assinatura.ts` (+ `assinatura.test.ts`) (a criar)
- Webhook: `src/app/api/webhooks/<plataforma>/route.ts` (a criar); `PUBLIC_PATHS` em `src/lib/middleware-action.ts` (comentário de webhook já existe)
- Dados: `src/server/assinatura.ts` (gate + processamento), models `Subscription` + `ProcessedWebhookEvent` em `prisma/schema.prisma` (a criar)
- Config/flag: `PAYWALL_ENABLED` + `PAYT_WEBHOOK_SECRET` (env central; `src/lib/supabase/config.ts`)
- Admin: estende [[US-012-admin-usuarios]]
- Relacionadas: [[US-002-cadastro]] (grátis → pago), [[US-018-bonus]], [[US-019-recuperacao-senha]]
- Dependências externas: plataforma de pagamento escolhida + (idealmente) e-mail transacional.
- Princípios aplicados: idempotência/transação (§19), feature flag (§23), authz por dono (§2), disciplina de dados (§5), scrubbing de PII (§21).
