"use client";

import { useState } from "react";
import Image from "next/image";
import Logo from "@/assets/logo.webp";
import { HugeiconsIcon } from "@hugeicons/react";
import { FireIcon } from "@hugeicons/core-free-icons";

export function MovieDetailPromo() {
  const [claimed, setClaimed] = useState(false);

  return (
    <section className="mt-5 px-gutter">
      <div className="flex items-center gap-3 rounded-xl bg-primary-fixed/60 p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface p-1.5">
          <Image
            src={Logo}
            alt="Maskot towa"
            width={36}
            height={36}
            className="object-contain drop-shadow-sm"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-primary">
            <span className="font-label-sm text-label-sm font-bold uppercase tracking-wider">
              Promo Khusus
            </span>
            <HugeiconsIcon icon={FireIcon} size={14} className="fill-current text-primary" />
          </div>
          <p className="font-body-sm text-body-sm text-on-surface leading-tight font-medium mt-0.5">
            Cashback 20% koin towa untuk studio IMAX hari ini.
          </p>
        </div>

        <button
          type="button"
          aria-label="Klaim voucher cashback IMAX"
          onClick={() => setClaimed(true)}
          disabled={claimed}
          className={`rounded-full px-3 py-1.5 font-label-sm text-label-sm whitespace-nowrap transition-all active:scale-95 cursor-pointer ${
            claimed
              ? "bg-gray-100 text-gray-500 font-semibold"
              : "bg-primary text-on-primary hover:bg-primary-container shadow-sm"
          }`}
        >
          {claimed ? "Diklaim ✓" : "Klaim"}
        </button>
      </div>
    </section>
  );
}

export default MovieDetailPromo;
