'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ok, err, type ActionResult } from '@/lib/action-result'
import { parseFormData, changePasswordSchema } from '@/lib/validation'
import { deleteOwnAccount, changeOwnPassword } from '@/server/account'

export type DeleteAccountState = ActionResult

export type ChangePasswordState = ActionResult

// Troca a própria senha (usuário logado). Valida na fronteira, delega para o
// server e devolve ActionResult. Erro sem PII (padrão do deleteAccountAction).
export async function changePasswordAction(
  _prev: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const parsed = parseFormData(changePasswordSchema, formData)
  if (!parsed.ok) return err(parsed.error)

  try {
    await changeOwnPassword(parsed.data.password)
  } catch (e) {
    console.error('changeOwnPassword falhou:', e instanceof Error ? e.message : e)
    return err('Não foi possível trocar a senha agora. Tente novamente em instantes.')
  }

  return ok()
}

// Sem input: o alvo da exclusão é sempre o usuário da sessão (deleteOwnAccount).
// Assinatura sem parâmetros é compatível com useActionState.
export async function deleteAccountAction(): Promise<DeleteAccountState> {
  try {
    await deleteOwnAccount()
  } catch (e) {
    // Observabilidade sem PII: só a mensagem do erro, nunca dados do usuário.
    console.error('deleteOwnAccount falhou:', e instanceof Error ? e.message : e)
    return err('Não foi possível excluir a conta agora. Tente novamente em instantes.')
  }

  // A sessão agora aponta para um usuário inexistente — limpa os cookies e
  // volta para a landing pública.
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
