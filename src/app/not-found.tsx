import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Home05Icon } from "@hugeicons/core-free-icons";
import LogoNotFound from "@/assets/logo=not-found.webp";

export default function NotFound() {
  return (
    <main className="relative flex h-dvh flex-col items-center overflow-hidden bg-surface pt-32 text-center">
      <div className="flex w-full justify-center">
        <Image
          src={LogoNotFound}
          alt="TicTap Maskot"
          width={160}
          height={160}
          className="h-40 w-40 object-contain"
        />
      </div>
      <p className="mt-4 font-headline-xl text-headline-xl font-extrabold text-primary">
        404
      </p>
      <h1 className="mt-1 font-headline-md text-headline-md font-bold text-on-surface">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 max-w-[260px] font-body-md text-body-md text-on-surface-variant">
        Halaman yang kamu cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 font-label-lg text-label-lg font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container"
      >
        <HugeiconsIcon icon={Home05Icon} size={20} />
        Kembali ke Beranda
      </Link>
    </main>
  );
}
