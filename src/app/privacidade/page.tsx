import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Política de Privacidade — Desafios da Paixão',
  description: 'Como tratamos seus dados no Desafios da Paixão, conforme a LGPD.',
}

export default function PrivacidadePage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-[13px] text-subtle hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Voltar
      </Link>

      <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Política de Privacidade</h1>
      <p className="mt-1 text-[13px] text-subtle">Última atualização: 4 de julho de 2026.</p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Quais dados coletamos</h2>
          <p>
            Coletamos apenas o necessário para o app funcionar: seu <strong>e-mail</strong> e{' '}
            <strong>senha</strong> (a senha é guardada de forma cifrada pelo provedor de
            autenticação — nunca vemos o texto). Ao usar ferramentas como o Diário de
            Reciprocidade, você cria <strong>registros sobre suas interações</strong>, que podem
            conter informações sensíveis sobre relacionamentos. Praticamos a{' '}
            <strong>minimização</strong>: só pedimos o indispensável.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Como usamos</h2>
          <p>
            Usamos seus dados para autenticar seu acesso e oferecer as ferramentas do app. Não
            vendemos nem compartilhamos seus dados com terceiros para publicidade. O conteúdo dos
            seus registros pessoais <strong>nunca é usado em logs ou relatórios de erro</strong>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Onde seus dados ficam</h2>
          <p>
            A autenticação e o banco de dados são operados via Supabase, e a hospedagem via Vercel.
            As conexões são cifradas em trânsito.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Seus direitos (LGPD)</h2>
          <p>
            Você pode acessar, corrigir e <strong>excluir</strong> seus dados a qualquer momento. A
            exclusão da conta remove seu login e todos os registros associados de forma permanente,
            direto na sua área do app.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Senha e suporte</h2>
          <p>
            No momento não enviamos e-mails automáticos — inclusive de redefinição de senha. Se você
            estiver logada, pode trocar a senha a qualquer momento em <strong>Minha conta</strong>. Se
            esquecer a senha e não conseguir entrar, fale com o suporte do app: nós redefinimos o seu
            acesso e enviamos a nova senha diretamente para você.
          </p>
        </section>
      </div>
    </main>
  )
}
