import { Skeleton } from '@/components/ui/skeleton'

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <Skeleton className="h-6 w-32" />
        <Skeleton className="mt-1.5 h-4 w-52" />
      </div>

      <div className="card-glass p-5 space-y-3">
        <Skeleton className="h-4 w-56" />
      </div>
    </div>
  )
}
