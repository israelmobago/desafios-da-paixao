import { Skeleton } from '@/components/ui/skeleton'

export default function DiarioLoading() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <Skeleton className="h-6 w-52" />
        <Skeleton className="mt-1.5 h-4 w-64" />
      </div>

      <div className="card-glass p-5 space-y-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-32" />
      </div>

      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
