# US-017 — FAQ (Perguntas frequentes)
**Status:** shipped (PR #13)
**Persona:** Visitante / Usuária
**Épico:** Lançamento & polish · **Fase:** 5
**Prioridade:** Média (reduz atrito de conversão e dúvidas de suporte)

## Contexto
No lançamento grátis, dúvidas recorrentes (o que é o app, é manipulação?, como funciona o login
sem confirmação de e-mail, e se eu esquecer a senha?) travam conversão e geram suporte manual.
Uma FAQ pública responde de uma vez, no tom da marca. Faz parte da Fase 5 (§ roadmap: `/faq`).

## 1. O que quero
Como visitante em dúvida (ou usuária nova), quero uma página de **perguntas frequentes** que
responda de forma direta e honesta o que é o app, o que ele **não** é (não é manipulação/"pegar
qualquer um"), como funciona o acesso grátis, privacidade dos meus dados e as limitações atuais
(ex.: recuperação de senha) — para decidir usar com confiança, sem precisar falar com suporte.

## 2. Como
Seguir a arquitetura de conteúdo do projeto (Regra 1): **conteúdo estático e tipado**, tela burra.
- **Tipo + conteúdo:** novo tipo `Faq` (pergunta, resposta, opcional `categoria`) em
  `src/content/types.ts`; lista em `src/content/faq.ts` (copy rascunhada por mim, você refina).
- **Tela:** `/faq` (rota pública, adicionar a `PUBLIC_PATHS` se público antes do login) usando um
  padrão de acordeão acessível (shadcn/ui) ou lista `<details>`; `metadata` própria; indexável.
- **Se houver lógica** (ex.: agrupar por categoria, filtrar): função **pura** em `src/lib/faq.ts`
  (recebe as perguntas, devolve agrupado) testada — nada de cálculo na tela.
- **Invariantes:** estender `src/content/content-invariants.test.ts` — todo item tem pergunta e
  resposta não-vazias; ids/slug únicos.
- **Guardrail de marca:** incluir explicitamente a pergunta **"e quando não devo insistir?"**,
  reforçando estratégia ≠ manipulação e o respeito a bloqueio/pedido de espaço.

## 3. O que NÃO quero
- Resposta que prometa resultado garantido em relacionamento ou que ensine manipulação/controle.
- Afirmar recursos inexistentes (ex.: "recupere a senha por e-mail") enquanto [[US-019-recuperacao-senha]]
  não existir — a FAQ deve dizer a **limitação real** (hoje o reset depende do admin).
- Lógica de agrupamento/render dentro do componente (vai para `src/lib/faq.ts`, puro).
- FAQ gigante e não navegável — agrupar por categoria se passar de ~8 perguntas.

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado a lista de FAQ, quando valido as invariantes, então toda pergunta e resposta são não-vazias e os ids são únicos.
- [ ] Dado `agruparFaq(perguntas)` (se houver categorias), quando agrupo, então cada pergunta cai na sua categoria e nenhuma some.
- [ ] Dado `/faq`, quando abro, então vejo as perguntas; ao expandir uma, vejo a resposta (acordeão acessível por teclado).
- [ ] Dado a pergunta sobre "não insistir", quando leio a resposta, então ela reforça estratégia ≠ manipulação.
- [ ] Dado a pergunta sobre senha esquecida, quando leio, então a resposta descreve a limitação atual (sem prometer reset por e-mail).
- [ ] Dado `/faq`, quando inspeciono o `<head>`, então há `metadata` própria e a rota é indexável.

## Definição de Pronto (DoD)
- [ ] Tipos → teste Vitest (Red) das invariantes/`src/lib/faq.ts` → conteúdo → tela → E2E de smoke.
- [ ] Copy revisada pelo dono do produto (tom da marca, honestidade sobre limitações).
- [ ] Card/link para a FAQ a partir da landing e/ou dashboard, conforme fizer sentido.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Tipos/Conteúdo: `src/content/types.ts` (`Faq`), `src/content/faq.ts` (a criar)
- Lógica pura: `src/lib/faq.ts` (+ `faq.test.ts`) — se houver agrupamento/filtro
- Tela: `src/app/faq/` (ou `src/app/(app)/faq/` se logada) (a criar)
- Invariantes: estender `src/content/content-invariants.test.ts`
- Relacionadas: [[US-015-landing]], [[US-019-recuperacao-senha]], [[US-018-bonus]]
- Placeholder: copy fina das perguntas/respostas — você refina.
