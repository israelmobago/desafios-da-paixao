import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Termos de Uso — Desafios da Paixão',
  description: 'Regras de uso do Desafios da Paixão.',
}

export default function TermosPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-[13px] text-subtle hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Voltar
      </Link>

      <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Termos de Uso</h1>
      <p className="mt-1 text-[13px] text-subtle">Última atualização: 4 de julho de 2026.</p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-muted-foreground">
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">O que é o app</h2>
          <p>
            O Desafios da Paixão oferece conteúdo educativo de comunicação para situações amorosas.
            Não é aconselhamento psicológico, terapêutico ou jurídico, e não substitui apoio
            profissional.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Uso responsável</h2>
          <p>
            O app ensina <strong>estratégia, não manipulação</strong>. Você concorda em respeitar os
            limites da outra pessoa: nada aqui deve ser usado para insistir diante de recusa,
            pressionar, perseguir ou assediar. Quando há bloqueio, pedido de espaço ou desrespeito, o
            caminho é recuar.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Sua conta</h2>
          <p>
            O cadastro é gratuito. Você é responsável por manter sua senha em segurança e pelas ações
            feitas na sua conta. Pode <strong>excluir sua conta</strong> quando quiser, direto no app.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Conteúdo e limitações</h2>
          <p>
            Os textos, frases e ferramentas são de propriedade do Desafios da Paixão e destinados ao
            seu uso pessoal. O app é oferecido &ldquo;como está&rdquo;, sem garantia de resultados —
            cada relação é única.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-semibold text-foreground">Alterações</h2>
          <p>
            Podemos atualizar estes termos. Mudanças relevantes serão comunicadas no app, e o uso
            continuado significa concordância com a versão vigente.
          </p>
        </section>
      </div>
    </main>
  )
}
