import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { FAQS } from '@/content/faq'
import { agruparFaq } from '@/lib/faq'

export const metadata: Metadata = {
  title: 'Perguntas frequentes — Desafios da Paixão',
  description:
    'O que é o Desafios da Paixão, como funciona o acesso grátis, privacidade dos seus dados e quando não insistir. Respostas diretas e honestas.',
}

// Página pública e estática. Acordeão via <details>/<summary> nativo: acessível
// por teclado e funciona sem JS — não precisa de componente client.
export default function FaqPage() {
  const grupos = agruparFaq(FAQS)

  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-[13px] text-subtle hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Voltar
      </Link>

      <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Perguntas frequentes</h1>
      <p className="mt-1 text-[13px] text-subtle">
        Respostas diretas — e honestas sobre o que o app ainda não faz.
      </p>

      <div className="mt-8 space-y-8">
        {grupos.map((grupo) => (
          <section key={grupo.categoria} className="space-y-3">
            <h2 className="font-heading text-lg font-semibold text-foreground">{grupo.titulo}</h2>

            <div className="space-y-2">
              {grupo.itens.map((item) => (
                <details key={item.id} className="card-glass group p-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[15px] font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                    {item.pergunta}
                    <ChevronDown className="h-4 w-4 shrink-0 text-subtle transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="px-4 pb-4 text-[14px] leading-relaxed text-muted-foreground">
                    {item.resposta}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
