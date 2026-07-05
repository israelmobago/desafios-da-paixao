# US-004 — Home "Comece por aqui"
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Ao entrar, ver um painel claro com todas as áreas do app em cards, sabendo o que já está
disponível e o que vem "em breve", para começar sem me perder.

## 2. Como
Tela `/dashboard` renderiza um grid a partir de `AREAS` (`src/content/areas.ts`). Cada card tem
título, descrição, ícone, rota e `status` (`disponivel` / `em-breve`). Cards `em-breve` aparecem
mas sinalizam que ainda não abrem.

## 3. O que NÃO quero
- Card apontando para rota que não existe.
- Card `em-breve` navegável como se estivesse pronto.
- Descrição que prometa manipulação — o tom é estratégia e leveza.

## 4. Como validar
- [ ] Dado a home, quando carrega, então mostra os cards de todas as áreas com título/descrição.
- [ ] Dado um card `disponivel`, quando clico, então navego para a rota correta.
- [ ] Dado um card `em-breve`, quando vejo, então ele está marcado como indisponível.

## Rastreabilidade
- Conteúdo: `src/content/areas.ts`
- Tela: `src/app/(app)/dashboard/`
- E2E: `tests/mvp.spec.ts`
