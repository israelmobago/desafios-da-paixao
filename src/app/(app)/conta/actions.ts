'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { err, type ActionResult } from '@/lib/action-result'
import { deleteOwnAccount } from '@/server/account'

export type DeleteAccountState = ActionResult

// Sem input: o alvo da exclusão é sempre o usuário da sessão (deleteOwnAccount).
// Assinatura sem parâmetros é compatível com useActionState.
export async function deleteAccountAction(): Promise<DeleteAccountState> {
  try {
    await deleteOwnAccount()
  } catch {
    return err('Não foi possível excluir a conta agora. Tente novamente em instantes.')
  }

  // A sessão agora aponta para um usuário inexistente — limpa os cookies e
  // volta para a landing pública.
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
