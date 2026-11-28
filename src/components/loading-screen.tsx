import Image from "next/image";
import LogoLoading from "@/assets/logo-loading.webp";

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({
  message = "Sedang memuat...",
}: LoadingScreenProps) {
  return (
    <main
      role="status"
      aria-live="polite"
      className="flex min-h-dvh w-full flex-col items-center justify-center bg-surface px-gutter text-center"
    >
      <div className="flex flex-col items-center">
        <Image
          src={LogoLoading}
          alt="Maskot towa sedang memuat"
          width={144}
          height={144}
          className="h-32 w-32 sm:h-36 sm:w-36 object-contain animate-bounce"
          priority
        />
        <div
          aria-hidden="true"
          className="-mt-1 h-3 w-24 rounded-full bg-on-surface/15 blur-xs animate-pulse"
        />
      </div>

      <p className="mt-space-lg font-title-md text-title-md font-bold text-on-surface">
        {message}
      </p>

      <div aria-hidden="true" className="mt-space-sm flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
        <span className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
        <span className="h-2 w-2 rounded-full bg-primary animate-bounce" />
      </div>
    </main>
  );
}
