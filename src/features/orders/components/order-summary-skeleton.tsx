import { Skeleton } from "@/components/skeleton";

export function OrderSummarySkeleton() {
  return (
    <div className="space-y-4 pt-4">
      {/* Banner status */}
      <Skeleton className="h-11 w-full rounded-xl" />

      {/* Kartu film */}
      <div className="flex gap-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4">
        <Skeleton className="h-36 w-24 shrink-0 rounded-lg" />
        <div className="flex flex-1 flex-col justify-between py-0.5">
          <Skeleton className="h-5 w-24" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/5" />
          </div>
        </div>
      </div>

      {/* Kartu transaksi */}
      <div className="space-y-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="border-t border-outline-variant/60 pt-4">
          <Skeleton className="h-6 w-full" />
        </div>
      </div>

      {/* Tombol aksi */}
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}

export default OrderSummarySkeleton;
