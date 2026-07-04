'use client'

import { deleteUserAction } from './actions'

export function DeleteUserButton({ userId, email }: { userId: string; email: string }) {
  return (
    <form
      action={deleteUserAction}
      onSubmit={(e) => {
        if (!confirm(`Deletar ${email}? Esta ação é irreversível e apaga os dados do usuário.`)) {
          e.preventDefault()
        }
      }}
    >
      <input type="hidden" name="userId" value={userId} />
      <button
        type="submit"
        className="rounded-md px-2 py-1 text-xs font-medium text-danger hover:bg-danger/10 transition-colors"
      >
        Deletar
      </button>
    </form>
  )
}
