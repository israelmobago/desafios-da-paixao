import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Compass,
  BookHeart,
  MessageCircleHeart,
  NotebookPen,
  ListChecks,
  CalendarDays,
  Route,
  ShieldCheck,
  PlayCircle,
  GraduationCap,
  Gift,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { StatusPill } from '@/components/ui/status-pill'
import { AREAS } from '@/content/areas'

const ICONS: Record<string, LucideIcon> = {
  Compass,
  BookHeart,
  MessageCircleHeart,
  NotebookPen,
  ListChecks,
  CalendarDays,
  Route,
  ShieldCheck,
  PlayCircle,
  GraduationCap,
  Gift,
}

export const metadata: Metadata = {
  title: 'Início — Desafios da Paixão',
  description: 'Comece por aqui: todas as áreas do app para se comunicar com mais segurança e estratégia.',
}

export default async function DashboardPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <PageHeading>Comece por aqui</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Comunique-se com mais segurança, leveza e estratégia — um micro-desafio de cada vez.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {AREAS.map((area) => {
          const Icon = ICONS[area.icone] ?? Compass
          const disponivel = area.status === 'disponivel'

          const inner = (
            <div
              className={[
                'card-glass h-full p-4 transition-all duration-150',
                disponivel
                  ? 'hover:-translate-y-0.5 hover:shadow-lg'
                  : 'opacity-60',
              ].join(' ')}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                {disponivel ? (
                  <ArrowRight className="h-4 w-4 text-subtle" />
                ) : (
                  <StatusPill tone="neutral">Em breve</StatusPill>
                )}
              </div>
              <h2 className="mt-3 font-heading text-[15px] font-semibold text-foreground">
                {area.titulo}
              </h2>
              <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                {area.descricao}
              </p>
            </div>
          )

          return disponivel && area.href ? (
            <Link key={area.titulo} href={area.href} className="block">
              {inner}
            </Link>
          ) : (
            <div key={area.titulo}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}
