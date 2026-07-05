# US-015 — Landing pública `/`
**Status:** shipped (main)
**Persona:** Visitante (ainda sem conta)
**Épico:** Entrada pública & conversão · **Fase:** 1
**Prioridade:** Alta (é a primeira tela que todo mundo vê)

## Contexto
Antes da Fase 1, a raiz `/` só redirecionava para `/login` — não havia porta de entrada que
apresentasse o produto e convertesse quem chega pela primeira vez (§17 do roadmap). A landing
resolve isso: uma página pública, estática e leve, que explica o valor e leva a criar conta.

## 1. O que quero
Como visitante que ainda não tem conta, quero abrir o endereço do app e entender **em segundos**
o que ele faz, ver que é seguro/estratégico (não manipulação) e ter um caminho óbvio para **criar
conta grátis** ou **entrar** se já sou usuária — sem bater numa tela de login sem contexto.

## 2. Como
Rota pública `/` renderizada por `src/app/page.tsx` — **estática** (sem dados por usuário, sem
`cookies()`), boa para CWV e indexação.
- **Header de conversão:** wordmark + headline ("Converse com mais segurança, leveza e
  estratégia") + subtítulo curto + dois CTAs empilhados: **"Criar conta grátis"** (`/cadastro`,
  primário) e **"Já tenho conta"** (`/login`, outline).
- **Destaques (prova de valor):** grid de 3 cards (`DESTAQUES`) — Diagnóstico, Biblioteca de
  micro-desafios, Gerador de frases — cada um com ícone + frase curta.
- **Bloco de marca:** card com `ShieldCheck` reforçando **"Estratégia, não manipulação"** — o app
  orienta a recuar quando há bloqueio, pedido de espaço ou desrespeito.
- **Footer legal:** links para `/privacidade` e `/termos` (ver US-016).
- **Middleware:** `/` está em `PUBLIC_PATHS` **e** em `ENTRY_PATHS` (`src/lib/middleware-action.ts`)
  → visitante sem sessão vê a landing; **usuário já logado que acessa `/` é redirecionado ao
  dashboard** (`getPostAuthRedirect`).
- **SEO:** superfície pública indexável via `src/app/robots.ts` (a área de membros fica no
  `disallow`). `ThemeToggle` disponível no canto (respeita tema claro/escuro).

## 3. O que NÃO quero
- **Guardrail de marca:** a copy nunca promete manipular/controlar o outro; o bloco de segurança é
  parte da própria dobra visível, não uma nota de rodapé escondida.
- Nenhum dado por usuário na landing (tem de permanecer estática/cacheável — nada de `cookies()`).
- Usuária já autenticada ver a landing como se estivesse deslogada (tem de ir ao dashboard).
- CTA que leve a página inexistente ou fluxo quebrado (os destinos `/cadastro` e `/login` existem).
- Poluir a área de membros no índice de busca (o `robots.ts` já barra as rotas internas).

## 4. Como validar
- [ ] Dado um visitante sem sessão, quando acessa `/`, então vê a headline, os 3 destaques, o bloco "estratégia, não manipulação" e os dois CTAs.
- [ ] Dado a landing, quando clico em "Criar conta grátis", então vou para `/cadastro`; quando clico em "Já tenho conta", vou para `/login`.
- [ ] Dado um usuário **já logado**, quando acessa `/`, então é redirecionado ao dashboard (não vê a landing).
- [ ] Dado o footer, quando clico em Privacidade/Termos, então abro `/privacidade` e `/termos`.
- [ ] Dado o `robots.ts`, quando um crawler lê, então `/` é permitida e `/dashboard`, `/diagnostico`, `/biblioteca`, `/gerador`, `/admin` estão em `disallow`.
- [ ] Dado a landing, quando renderiza, então não depende de sessão/`cookies()` (permanece estática).

## Definição de Pronto (DoD)
- [ ] `/` em `PUBLIC_PATHS` e `ENTRY_PATHS`; redirect de logado coberto por teste de `getMiddlewareAction`.
- [ ] E2E cobre visitante vendo a landing + CTA levando ao cadastro/login.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Tela: `src/app/page.tsx` (landing estática; `DESTAQUES`)
- Middleware: `src/lib/middleware-action.ts` (`PUBLIC_PATHS`, `ENTRY_PATHS`, `getPostAuthRedirect`) (+ `middleware-action.test.ts`)
- SEO: `src/app/robots.ts`
- Relacionadas: [[US-001-login]], [[US-002-cadastro]], [[US-016-legais]]
