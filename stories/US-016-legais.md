# US-016 — Páginas legais (Privacidade + Termos)
**Status:** shipped (main)
**Persona:** Visitante / Usuária
**Épico:** LGPD & conformidade · **Fase:** 1
**Prioridade:** Alta (bloqueante para subir produto no Brasil)

## Contexto
O app guarda **dados sensíveis de relacionamento** (Diário de Reciprocidade — categoria sensível
pela LGPD). Sem política de privacidade, termos de uso e consentimento, não se lança produto no
Brasil (§3 do roadmap). Estas páginas dão transparência e sustentam o consentimento do cadastro.

## 1. O que quero
Como visitante ou usuária, quero **ler com clareza** como meus dados são tratados (o que é
coletado, por quê, como excluo) e quais são as regras de uso do serviço — a qualquer momento,
esteja eu logada ou não — para dar meu consentimento de forma informada.

## 2. Como
Duas rotas públicas e **estáticas**, cada uma com `metadata` própria (title/description) para SEO:
- **`/privacidade`** (`src/app/privacidade/page.tsx`): explica **minimização** (coleta só e-mail +
  senha cifrada pelo provedor; registros do Diário são criados pela própria usuária), finalidade,
  e o **direito de exclusão** da conta/dados (liga a [[US-003-exclusao-conta]]). Data de "última
  atualização" visível. Link "Voltar" para `/`.
- **`/termos`** (`src/app/termos/page.tsx`): regras de uso do serviço, também com `metadata` e
  "Voltar".
- **Acesso:** ambas em `PUBLIC_PATHS` mas **fora** de `ENTRY_PATHS` (`src/lib/middleware-action.ts`)
  → propositalmente **continuam acessíveis mesmo autenticada** (são úteis logada; não redirecionam
  ao dashboard). Indexáveis pelo `robots.ts`.
- **Consentimento:** o `/cadastro` (US-002) referencia estas páginas no aceite (LGPD).

## 3. O que NÃO quero
- Coletar mais dados do que o necessário (princípio da minimização) — o texto reflete só o que é
  coletado de fato.
- Prometer o que o produto não faz (ex.: não afirmar reset de senha por e-mail enquanto §8 não
  existir — ver [[US-019-recuperacao-senha]]).
- Redirecionar a usuária logada para fora das páginas legais (elas **não** são `ENTRY_PATHS`).
- Texto genérico "template" que não descreva o tratamento real (Diário = dado sensível; exclusão
  transacional).
- Deixar as páginas legais fora do índice de busca (a superfície pública é indexável).

## 4. Como validar
- [ ] Dado um visitante sem sessão, quando acessa `/privacidade` ou `/termos`, então lê o conteúdo (não é redirecionado ao login).
- [ ] Dado uma usuária **logada**, quando acessa `/privacidade` ou `/termos`, então **continua vendo a página** (não vai ao dashboard).
- [ ] Dado a política de privacidade, quando leio, então há seção sobre dados coletados, finalidade e o **direito de excluir a conta/dados**.
- [ ] Dado cada página legal, quando inspeciono o `<head>`, então há `metadata` (title/description) própria.
- [ ] Dado o link "Voltar", quando clico, então retorno para `/`.
- [ ] Dado o fluxo de cadastro (US-002), quando aceito os termos, então o consentimento referencia estas páginas.

## Definição de Pronto (DoD)
- [ ] `/privacidade` e `/termos` em `PUBLIC_PATHS`, fora de `ENTRY_PATHS` (coberto por teste de `getMiddlewareAction`).
- [ ] Texto revisado por quem entende do produto (o *quê/porquê* do tratamento de dados).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Telas: `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`
- Middleware: `src/lib/middleware-action.ts` (`PUBLIC_PATHS` sem `ENTRY_PATHS`) (+ `middleware-action.test.ts`)
- SEO: `src/app/robots.ts`
- Relacionadas: [[US-002-cadastro]] (consentimento), [[US-003-exclusao-conta]] (direito de exclusão), [[US-015-landing]] (footer)
