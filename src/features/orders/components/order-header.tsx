"use client";

import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

interface OrderHeaderProps {
  title?: string;
}

export function OrderHeader({ title = "Ringkasan Pesanan" }: OrderHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 w-full z-40 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/50">
      <div className="h-16 px-gutter flex items-center gap-space-xs min-w-0">
        <button
          type="button"
          aria-label="Kembali"
          onClick={() => router.back()}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={24} strokeWidth={2} />
        </button>
        <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface truncate">
          {title}
        </h1>
      </div>
    </header>
  );
}
