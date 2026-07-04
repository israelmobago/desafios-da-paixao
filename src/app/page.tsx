import { redirect } from 'next/navigation'

// A raiz não tem conteúdo próprio: o middleware já roteia visitantes não
// autenticados para /login. Quem chega aqui está autenticado, então vai
// direto ao painel.
export default function Home() {
  redirect('/dashboard')
}
