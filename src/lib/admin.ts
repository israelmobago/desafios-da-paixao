// ADMIN_EMAIL é server-only (sem prefixo NEXT_PUBLIC): não embarca a identidade
// do admin no bundle do cliente. isAdminEmail só é chamado em Server Components.
export function isAdminEmail(email: string | undefined): boolean {
  const adminEmail = process.env.ADMIN_EMAIL
  return !!email && !!adminEmail && email === adminEmail
}
