# US-001 — Login por e-mail+senha
**Status:** shipped (main)
**Persona:** Usuária (com conta)
**Épico:** Acesso & conta · **Fase:** 0 (MVP)
**Prioridade:** Alta (é a porta única de acesso à área logada)

## Contexto
O app não tem domínio/SMTP próprio, então o magic link foi removido
([[auth-email-senha-sem-magic-link]]): sobra **e-mail+senha** como único método. Como o produto
guarda dados sensíveis (Diário), o acesso precisa ser um choke point confiável, com o middleware
protegendo tudo que não for explicitamente público.

## 1. O que quero
Como usuária que já tem conta, quero entrar com meu **e-mail e senha** por um único ponto de
entrada — sem depender de link no e-mail nem de configurar nada — e receber uma mensagem clara se
errar a credencial, para acessar minhas ferramentas com segurança.

## 2. Como
Tela `/login` com formulário e-mail+senha (Supabase Auth via **Server Action** fina que valida e
delega). O **middleware** (`getMiddlewareAction`) protege todas as rotas exceto as de
`PUBLIC_PATHS`; visitante sem sessão numa rota protegida é redirecionado para `/login`, e usuária
já logada numa porta de entrada vai ao dashboard (`getPostAuthRedirect`). Erros do Supabase são
**traduzidos** para português amigável em `src/lib/auth-errors.ts` (ex.: credencial inválida), sem
vazar detalhe técnico. A decisão do middleware e o parsing de erro são **puros e testados**
(`src/lib/`), separados da infra (`src/lib/auth-actions.ts`, `src/lib/supabase/`).

## 3. O que NÃO quero
- Magic link como método de login (removido — sem SMTP; recovery futuro em [[US-019-recuperacao-senha]]).
- Vazar stack/detalhe técnico do erro do Supabase para a usuária.
- Deixar qualquer rota protegida acessível sem sessão (falha de choke point).
- Colocar a decisão de redirecionamento na tela/Action em vez da função pura do middleware.

## 4. Como validar
- [ ] Dado um e-mail+senha corretos, quando envio, então sou autenticada e vou para a área logada.
- [ ] Dado uma credencial errada, quando envio, então vejo mensagem clara em português (sem stack técnico).
- [ ] Dado um visitante sem sessão, quando acessa uma rota protegida, então é redirecionado para `/login`.
- [ ] Dado um caminho em `PUBLIC_PATHS`, quando acesso sem sessão, então **não** sou redirecionada.
- [ ] Dado uma usuária **já logada**, quando acessa `/login`, então é levada ao dashboard (`getPostAuthRedirect`).
- [ ] Dado campos vazios, quando envio, então a Action barra sem chamar o Supabase (validação na borda).

## Definição de Pronto (DoD)
- [ ] Decisão do middleware e tradução de erro cobertas por testes puros (`middleware-action.test.ts`, `auth-errors.test.ts`).
- [ ] E2E cobre login feliz + credencial inválida + proteção de rota.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Lógica pura: `src/lib/auth.ts` (+ `auth.test.ts`), `src/lib/auth-errors.ts` (+ `auth-errors.test.ts`), `src/lib/middleware-action.ts` (+ `middleware-action.test.ts`)
- Auth/infra: `src/lib/auth-actions.ts`, `src/lib/supabase/`
- Tela: `src/app/login/`
- E2E: `tests/auth.spec.ts`
- Relacionadas: [[US-002-cadastro]], [[US-015-landing]], [[US-019-recuperacao-senha]], [[auth-email-senha-sem-magic-link]]
