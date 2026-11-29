import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";

export function OrderNote() {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-outline-variant/50 bg-surface-container-low px-3.5 py-2.5 text-on-surface-variant">
      <HugeiconsIcon
        icon={InformationCircleIcon}
        size={16}
        strokeWidth={2}
        className="mt-0.5 shrink-0 text-on-surface-variant/80"
      />
      <p className="font-body-sm text-body-sm leading-relaxed">
        Tiket yang sudah dibeli tidak dapat diubah jadwal atau dibatalkan.
      </p>
    </div>
  );
}
