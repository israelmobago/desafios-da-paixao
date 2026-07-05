import { Skeleton } from '@/components/ui/skeleton'

export default function TrilhasLoading() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Skeleton className="h-6 w-52" />
        <Skeleton className="mt-1.5 h-4 w-64" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
