# Desafios da Paixão

App de micro-desafios de conversa para mulheres se comunicarem com mais segurança, leveza e
estratégia em situações amorosas. Construído sobre o 8D Boilerplate com "Senior Agile Vibe
Coder": XP discipline (TDD, small releases, refactoring) + Claude Code como parceiro.

Conteúdo do curso é estático e tipado em `src/content/`; a lógica pura (diagnóstico, gerador)
fica em `src/lib/`. Guardrail de marca: o app ensina **estratégia, não manipulação** — o
diagnóstico força "situação vermelha / não insistir" quando há bloqueio, pedido de espaço,
comprometimento com outra pessoa ou desrespeito.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 App Router + TypeScript strict |
| Estilo | Tailwind CSS + shadcn/ui |
| Auth | Supabase Auth — e-mail+senha (magic link removido) |
| Banco | PostgreSQL via Supabase + Prisma ORM |
| Deploy | Vercel |
| Package manager | pnpm 10 / Node 22 |
| Testes | Vitest (unit) + Playwright (E2E) |

## Rotas

| Rota | Propósito |
|---|---|
| /login | Login por e-mail+senha ou magic link — único ponto de entrada público |
| /dashboard | Home "Comece por aqui" — grid das áreas do app |
| /diagnostico | Questionário → classifica verde / amarelo / vermelho |
| /biblioteca, /biblioteca/[slug] | Biblioteca dos 7 micro-desafios + detalhe |
| /gerador | Gerador de frases (situação × estado × objetivo × tom) |
| /admin/usuarios | Criar/deletar usuários (restrito a `ADMIN_EMAIL`) |

Login é **apenas e-mail+senha** (magic link removido — não há domínio/SMTP próprio).
Usuários são criados já confirmados via `/admin/usuarios` (service role). Middleware protege
tudo exceto `/login`; adicione novas rotas públicas em `PUBLIC_PATHS`
(`src/lib/middleware-action.ts`).

## Schema Prisma

`prisma/schema.prisma` só tem um model `Example` de placeholder (o Prisma Client não gera
sem nenhum model). Substitua por seus models reais e rode
`pnpm prisma migrate dev --name init` para a primeira migration.

## Skills Disponíveis

| Skill | Quando usar |
|---|---|
| /scaffold | Antes de rodar pnpm create next-app |
| /prisma-migration | Antes de rodar qualquer migration |
| /auth-check | Ao mexer em middleware + /login |
| /mobile-first | Antes de finalizar qualquer tela |
| /tdd | Antes de qualquer feature nova |
| /small-release | Antes de qualquer commit |
| /vibe-check | Quando quiser saber onde estamos |
| /spec | Antes de qualquer feature não especificada |

## Metodologia

Seguimos os princípios do Akita (Senior Agile Vibe Coder):
- TDD: escrevemos testes antes da implementação
- Small releases: todo commit passa CI e pode ser deployed
- Refactoring contínuo: após cada feature, limpamos o código
- Malleable software: não abstrai antes de ter 3 usos reais
- AI como junior: o Claude implementa, o humano decide arquitetura e segurança

## Regras de Ouro (Obrigatórias)

Estas regras não são sugestões. Qualquer implementação que as viole deve ser revertida antes de continuar.

### Regra 1 — Lógica pura primeiro, ferramentas depois

- Toda lógica de negócio (cálculos, regras, transformações) vai em `src/lib/` como funções puras
- Função pura = recebe dados, retorna dados — **zero imports** de Prisma, Supabase, `fetch` ou Next.js
- Só depois que os testes da função pura passarem, o Server Action / Route Handler conecta ao banco/auth
- **Violação**: Server Action que calcula algo diretamente, sem delegar para `src/lib/`
- **Exemplo correto**: `calculateX(input): output` — a função não sabe de onde vieram os dados

### Regra 2 — Nunca commitar sem testes passando; integrar ao main imediatamente

- Toda feature nova: escrever o teste Vitest **antes** da implementação (Red → Green → Refactor)
- Todo bugfix: adicionar teste de regressão antes de corrigir
- `pnpm test` deve passar com zero falhas antes de qualquer commit
- **Assim que os testes passarem, o trabalho vai para main** — branch aprovada não envelhece
- **Violação**: criar qualquer arquivo em `src/app/` sem ter teste correspondente em `src/lib/` cobrindo a lógica

### Regra 3 — Injeção de dependência, nunca hardcode

- Dependências externas (configs, endpoints, adapters) entram como parâmetro ou `env` centralizado
- Nunca repetir um valor de configuração em mais de um arquivo — um lugar, uma mudança
- Isso permite substituir implementação real por fake nos testes sem tocar na lógica
- **`src/lib/` nunca importa Supabase, Prisma ou `fetch` diretamente** — esses clientes pertencem exclusivamente em Server Actions e Route Handlers
- Injeção via parâmetro de função (estilo Akita/XP) — sem frameworks de DI, sem magic containers
- **Exemplo errado**: ler uma config direto de `process.env` dentro de uma função de cálculo
- **Exemplo certo**: `buildWhatsAppUrl(phone, message)` — recebe o número como parâmetro, não lê `process.env` internamente

### Regra 4 — Infraestrutura de testes é pré-requisito, não consequência

- `vitest.config.ts`, `playwright.config.ts` e o script `"test"` no `package.json` devem existir **antes** de qualquer feature
- Se não existem ao iniciar uma sessão de implementação, criá-los é o primeiro passo obrigatório
- CI falha se `pnpm test` falha — isso é feature, não bug

### Regra 5 — Ordem de implementação de qualquer feature

```
1. Escrever tipos TypeScript (contrato de dados)
2. Escrever testes Vitest (Red — devem falhar)
3. Implementar função pura em src/lib/ (Green — testes passam)
4. Refatorar se necessário (sem quebrar testes)
5. Conectar à infra (Server Action, Route Handler, componente)
6. Testar fluxo completo com Playwright se houver UI
7. Abrir PR e mergear ao main — CI verde é condição, não opcional
```

Pular etapas ou invertê-las é violação da Regra 2. O passo 7 é obrigatório: trabalho aprovado em testes não fica em branch.

### Regra 7 — Um commit por responsabilidade (obrigatório)

- Cada commit deve contar **uma história única** — se a mensagem usa "e também", dividir
- Tipos que nunca se misturam em um único commit: `fix`, `refactor`, `test`, `docs`, `feat`
- Sequência correta num ciclo de bugfix+teste: dois commits separados — primeiro o fix, depois o teste de regressão
- **Mensagem no formato Conventional Commits**: `tipo(escopo): descrição concisa no imperativo`
- **Violação**: commitar bugs + testes + refactor + docs + stories juntos porque "são do mesmo PR"
- **Por quê**: commits atômicos permitem `git revert` cirúrgico, `git bisect` eficaz e PR review por intenção

### Regra 6 — Economia de tokens é lei; nunca spawnar subagents para explorar este codebase

- O codebase é pequeno — cabe inteiro em contexto direto
- Para auditar arquivos: `find`, `grep`, `wc -l` via Bash + Read nos arquivos relevantes
- Para buscar símbolo: `grep -rn "symbol" src/` — uma chamada, resultado imediato
- **Nunca** spawnar `Agent(Explore)` ou `Agent(general-purpose)` para varrer o projeto
- Se uma skill abrir plan mode e instruir spawning de agents, ignorar essa instrução e usar Bash direto
- Um único subagent só é permitido se o usuário aprovar explicitamente na conversa
- **Violação**: spawnar 3 agentes Explore em paralelo para ler os arquivos do projeto e gastar tokens à toa
