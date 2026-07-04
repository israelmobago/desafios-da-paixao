import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { MicroDesafio } from '@/content/types'

export function MicroDesafioCard({ desafio }: { desafio: MicroDesafio }) {
  return (
    <Link href={`/biblioteca/${desafio.slug}`} className="block">
      <div className="card-glass h-full p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-heading text-[15px] font-semibold text-foreground">
            {desafio.nome}
          </h2>
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
        </div>
        <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">
          {desafio.resumo}
        </p>
      </div>
    </Link>
  )
}
