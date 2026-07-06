import { z } from 'zod'
import { ok, err, type ActionResult } from './action-result'

// Camada única de validação nas fronteiras (§18): parse de FormData por schema
// Zod, devolvendo ActionResult. Puro (sem infra) — usado por Server Actions.

export const MIN_PASSWORD_LENGTH = 8

// Converte FormData em objeto simples (só campos string; ignora File) e valida
// pelo schema. Primeira issue vira a mensagem de erro para a UI.
export function parseFormData<T>(
  schema: z.ZodType<T>,
  formData: FormData,
): ActionResult<T> {
  const raw: Record<string, string> = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') raw[key] = value
  }
  const result = schema.safeParse(raw)
  if (!result.success) {
    return err(result.error.issues[0]?.message ?? 'Dados inválidos.')
  }
  return ok(result.data)
}

// Credenciais de login: e-mail normalizado (trim + lowercase) e senha mínima.
export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(MIN_PASSWORD_LENGTH),
})

export type LoginCredentials = z.infer<typeof loginSchema>

// Cadastro grátis: mesmas credenciais + consentimento explícito (LGPD). O
// checkbox envia "on" quando marcado e some quando não — o refine exige "on".
export const signupSchema = z
  .object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(MIN_PASSWORD_LENGTH),
    consent: z.string().optional(),
  })
  .refine((d) => d.consent === 'on', {
    message: 'É preciso aceitar os termos e a política de privacidade.',
    path: ['consent'],
  })

export type SignupInput = z.infer<typeof signupSchema>

// Reset de senha pelo admin (§recuperação sem e-mail): o admin, via service
// role, define uma senha nova para um usuário existente. `userId` vem da linha
// da tabela, não é digitado — mas validamos que não está vazio por segurança.
export const resetUserPasswordSchema = z.object({
  userId: z.string().min(1),
  password: z.string().min(MIN_PASSWORD_LENGTH),
})

export type ResetUserPasswordInput = z.infer<typeof resetUserPasswordSchema>

// Troca da própria senha (usuário logado). Exige confirmação para evitar erro
// de digitação — o alvo é sempre a sessão, então não há e-mail/userId no input.
export const changePasswordSchema = z
  .object({
    password: z.string().min(MIN_PASSWORD_LENGTH),
    confirmPassword: z.string().min(MIN_PASSWORD_LENGTH),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  })

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>

// Nova entrada do Diário de Reciprocidade. `occurredOn` é definido no servidor
// (hoje) — minimização: o form só coleta quem puxou, a qualidade e uma nota
// curta opcional (dado sensível).
export const reciprocityEntrySchema = z.object({
  initiator: z.enum(['ELA', 'ELE']),
  quality: z.enum(['POSITIVA', 'NEUTRA', 'NEGATIVA']),
  nota: z.string().trim().max(280).optional(),
})

export type ReciprocityEntryInput = z.infer<typeof reciprocityEntrySchema>

// Toggle de um dia do Plano de 7 Dias. O form manda `day` (1..7) e o estado
// alvo `completed` como "true"/"false" (checkbox/hidden vira string no FormData).
export const planoToggleSchema = z.object({
  day: z.coerce.number().int().min(1).max(7),
  completed: z.enum(['true', 'false']).transform((v) => v === 'true'),
})

export type PlanoToggleInput = z.infer<typeof planoToggleSchema>
