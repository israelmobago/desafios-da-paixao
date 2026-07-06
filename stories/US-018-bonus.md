# US-018 — Bônus / materiais extras
**Status:** shipped (PR #14) · copy é rascunho a refinar
**Persona:** Usuária (logada)
**Épico:** Lançamento & polish · **Fase:** 5
**Prioridade:** Média (aumenta valor percebido e retenção)

## Contexto
O curso prevê materiais bônus além das áreas principais (§ roadmap Fase 5: `/bonus`). É conteúdo
de valor agregado para quem já entrou — reforça a percepção de que "vale a pena" e prepara o
terreno para a futura área paga ([[US-020-assinatura-pagamento]]).

## 1. O que quero
Como usuária logada, quero uma seção de **bônus** com materiais extras (ex.: guias rápidos,
roteiros de conversa, checklists complementares, PDFs/links selecionados) organizados e fáceis de
acessar — para aproveitar mais o app além das ferramentas principais.

## 2. Como
Mesma disciplina de conteúdo estático tipado:
- **Tipo + conteúdo:** tipo `Bonus` (slug, título, descrição, tipo do material — `link`/`pdf`/
  `texto` —, `href` ou corpo) em `src/content/types.ts`; lista em `src/content/bonus.ts`
  (rascunho meu; você refina o conteúdo real).
- **Tela:** `/bonus` na **área logada** (`src/app/(app)/bonus/`), grid de cards; se um material for
  texto longo, detalhe em `/bonus/[slug]`. `metadata` própria.
- **Home:** o card "Bônus" em `AREAS` (`src/content/areas.ts`) passa a `disponivel` com `href`.
- **Lógica pura** (se houver — ex.: filtrar por tipo, resolver slug): `src/lib/bonus.ts`
  (`getBonus(slug)`) testada, espelhando `getMicroDesafio`.
- **Invariantes:** estender `content-invariants.test.ts` — slugs únicos; todo bônus com `href`/
  corpo válido; se `AREAS` do bônus é `disponivel`, a rota existe.

## 3. O que NÃO quero
- Materiais que ensinem manipulação/pressão — todo bônus segue o guardrail de marca.
- Link quebrado ou material sem destino (invariante barra `href` vazio / slug inexistente).
- Colocar o bônus como público (é valor para quem entrou — fica na área logada).
- Antecipar paywall aqui: no lançamento **grátis**, todo bônus é acessível a qualquer logada; a
  segmentação grátis×pago é responsabilidade de [[US-020-assinatura-pagamento]] (flag `PAYWALL_ENABLED`).
- Resolver/renderizar material dentro do componente sem passar pela função pura (quando houver lógica).

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado a lista de bônus, quando valido invariantes, então slugs são únicos e todo item tem destino (`href` ou corpo) válido.
- [ ] Dado `getBonus(slug)` com slug válido, quando busco, então retorno o material; com slug inexistente, retorno `undefined`.
- [ ] Dado uma usuária logada, quando acessa `/bonus`, então vê os cards de materiais.
- [ ] Dado um visitante **sem sessão**, quando acessa `/bonus`, então é redirecionado ao login (rota protegida).
- [ ] Dado o card "Bônus" na home, quando as invariantes rodam, então ele é `disponivel` **e** aponta para uma rota existente.
- [ ] Dado um bônus com detalhe, quando acesso `/bonus/[slug]` inexistente, então recebo not-found (não crash).

## Definição de Pronto (DoD)
- [ ] Tipos → invariantes/`src/lib/bonus.ts` (Red) → conteúdo → tela → E2E de smoke logado.
- [ ] `AREAS` do bônus `disponivel` só quando a rota existe (invariante garante).
- [ ] Conteúdo real revisado pelo dono do produto.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Tipos/Conteúdo: `src/content/types.ts` (`Bonus`), `src/content/bonus.ts` (a criar)
- Lógica pura: `src/lib/bonus.ts` (+ `bonus.test.ts`) — se houver resolução/filtro
- Tela: `src/app/(app)/bonus/` (+ `bonus/[slug]/` se houver detalhe) (a criar)
- Home: `src/content/areas.ts` (card Bônus → `disponivel`)
- Invariantes: estender `src/content/content-invariants.test.ts`
- Relacionadas: [[US-004-dashboard]], [[US-017-faq]], [[US-020-assinatura-pagamento]]
- Placeholder: materiais reais (links/PDFs/textos) — você fornece/refina.
