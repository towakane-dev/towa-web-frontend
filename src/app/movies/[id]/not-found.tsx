import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Film02Icon, ArrowLeft01Icon } from "@hugeicons/core-free-icons";

export default function MovieNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-margin text-center">
      <div className="w-16 h-16 rounded-full bg-red-50 text-primary flex items-center justify-center mb-4">
        <HugeiconsIcon icon={Film02Icon} size={32} strokeWidth={1.5} />
      </div>

      <h1 className="text-xl font-bold text-gray-900 mb-2">
        Film Tidak Ditemukan
      </h1>

      <p className="text-sm text-gray-500 max-w-xs mb-6">
        Maaf, film yang Anda cari tidak tersedia atau mungkin tautan sudah kedaluwarsa.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-white text-label-md font-bold transition-all shadow-sm active:scale-95"
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2} />
        <span>Kembali ke Beranda</span>
      </Link>
    </div>
  );
}
