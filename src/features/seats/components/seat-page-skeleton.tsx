import { Skeleton } from "@/components/skeleton";

export function SeatPageSkeleton() {
  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface animate-pulse">
      {/* Header */}
      <header className="border-b border-gray-100/50">
        <div className="h-16 px-gutter flex items-center gap-space-xs">
          <Skeleton className="h-11 w-11 rounded-full" />
          <Skeleton className="h-5 w-32" />
        </div>
        <div className="h-11 px-gutter pb-1 flex items-center justify-between">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-24" />
        </div>
      </header>

      {/* Legend */}
      <div className="flex justify-center gap-4 pt-6">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-24 rounded-full" />
      </div>

      {/* Seat map card */}
      <section className="px-2 pt-4">
        <div className="mx-auto w-full max-w-lg rounded-3xl border border-outline-variant/60 bg-surface-container-lowest px-3 pb-6 pt-5">
          <div className="mb-8 px-8">
            <Skeleton className="mx-auto h-9 w-3/4 rounded-[50%]" />
            <Skeleton className="mx-auto mt-2 h-4 w-16" />
          </div>

          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-2">
                <div className="flex flex-1 justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="aspect-square min-w-0 flex-1 max-w-8 rounded-md"
                    />
                  ))}
                </div>
                <div className="w-3 self-stretch shrink-0" />
                <div className="flex flex-1 justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton
                      key={i}
                      className="aspect-square min-w-0 flex-1 max-w-8 rounded-md"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary bar */}
      <div className="mt-6 px-gutter space-y-4">
        <Skeleton className="h-14 w-full rounded-xl" />
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default SeatPageSkeleton;
