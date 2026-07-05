import { Skeleton } from '@/components/ui/skeleton'

export default function PlanoLoading() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <Skeleton className="h-6 w-40" />
        <Skeleton className="mt-1.5 h-4 w-60" />
      </div>

      <Skeleton className="h-2 w-full rounded-full" />

      <div className="space-y-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
