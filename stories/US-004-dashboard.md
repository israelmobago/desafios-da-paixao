# US-004 — Home "Comece por aqui"
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Navegação & home · **Fase:** 0 (MVP)
**Prioridade:** Alta (é o hub que orienta o uso de tudo)

## Contexto
Depois de logar, a usuária precisa de um ponto de partida claro que mostre tudo que o app oferece e
o que ainda está por vir — sem se perder entre rotas. O grid é dirigido por conteúdo estático
tipado (`AREAS`), então cresce junto com as features sem mexer na tela.

## 1. O que quero
Como usuária logada, quero **ao entrar ver um painel claro** com todas as áreas do app em cards,
sabendo o que já está **disponível** e o que vem **"em breve"**, para começar pelo que faz sentido
sem me perder.

## 2. Como
Tela `/dashboard` renderiza um grid a partir de `AREAS` (`src/content/areas.ts`). Cada card tem
título, descrição, ícone, rota e `status` (`disponivel` / `em-breve`). Cards `disponivel` navegam;
cards `em-breve` aparecem mas sinalizam que ainda não abrem. A invariante de conteúdo
(`content-invariants.test.ts`) garante que **todo card `disponivel` aponta para uma rota existente**.

## 3. O que NÃO quero
- Card `disponivel` apontando para rota que não existe (invariante deve barrar).
- Card `em-breve` navegável como se estivesse pronto.
- Descrição que prometa manipulação — o tom é estratégia e leveza (guardrail de marca).
- Lógica de status/rota calculada na tela em vez de vir do conteúdo tipado.

## 4. Como validar
- [ ] Dado a home, quando carrega, então mostra os cards de todas as áreas com título/descrição.
- [ ] Dado um card `disponivel`, quando clico, então navego para a rota correta.
- [ ] Dado um card `em-breve`, quando vejo, então ele está marcado como indisponível (não navega).
- [ ] Dado as invariantes de conteúdo, quando rodam, então todo card `disponivel` tem rota existente.
- [ ] Dado um visitante sem sessão, quando acessa `/dashboard`, então é redirecionado ao login (rota protegida).

## Definição de Pronto (DoD)
- [ ] Invariante conteúdo↔rota verde para todos os cards `disponivel`.
- [ ] E2E de smoke da home (`mvp.spec.ts`).
- [ ] Ao entregar cada feature nova, seu card vira `disponivel` (fecha em [[US-014-nav-polish]]).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/areas.ts`
- Tela: `src/app/(app)/dashboard/`
- Invariantes: `src/content/content-invariants.test.ts`
- E2E: `tests/mvp.spec.ts`
- Relacionadas: [[US-014-nav-polish]] (home toda `disponivel` + nav mobile), [[US-018-bonus]]
