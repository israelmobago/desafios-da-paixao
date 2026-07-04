export type AuthError = { status: number; message: string }

// Mapeia o erro cru do provedor de auth (Supabase, em inglês) para uma resposta
// segura em PT: status HTTP coerente + mensagem sem vazar detalhes internos nem
// permitir enumeração de e-mails. Fonte única (DRY) para login por senha e magic
// link.
export function authError(rawMessage: string): AuthError {
  const m = rawMessage.toLowerCase()

  if (m.includes('rate limit') || m.includes('too many')) {
    return {
      status: 429,
      message: 'Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.',
    }
  }

  if (m.includes('invalid login credentials') || m.includes('invalid credentials')) {
    return { status: 401, message: 'E-mail ou senha incorretos.' }
  }

  if (m.includes('already registered') || m.includes('already been registered') || m.includes('already exists')) {
    return {
      status: 409,
      message: 'Não foi possível criar a conta. Se você já tem cadastro, faça login.',
    }
  }

  return {
    status: 500,
    message: 'Não foi possível concluir agora. Tente novamente em instantes.',
  }
}
