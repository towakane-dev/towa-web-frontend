import { Skeleton } from "@/components/skeleton";

export function OrderListSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex gap-3 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-3"
        >
          <Skeleton className="h-20 w-14 shrink-0 rounded-md" />
          <div className="flex-1 space-y-2 py-0.5">
            <div className="flex items-start justify-between gap-2">
              <Skeleton className="h-5 w-3/5" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="h-4 w-2/5" />
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderListSkeleton;
