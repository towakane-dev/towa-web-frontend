import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import HomeBannerImage from "@/assets/home-banner.webp";
import BannerCloudImage from "@/assets/banner-cloud.svg";

export function FeaturedMovieBanner() {
  return (
    <section className="w-full">
      <div className="relative min-h-[270px] sm:min-h-[340px] md:min-h-[420px] lg:min-h-[470px] w-full overflow-hidden bg-primary flex">
        <Image
          src={HomeBannerImage}
          alt="Ilustrasi bioskop towa Now Showing"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-bottom"
          priority
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src={BannerCloudImage}
            alt=""
            unoptimized
            className="absolute top-6 left-0 w-24 sm:w-32 md:w-40 opacity-90 animate-cloud-slow [animation-delay:-14s] motion-reduce:animate-none"
          />
          <Image
            src={BannerCloudImage}
            alt=""
            unoptimized
            className="absolute top-20 sm:top-28 left-0 w-16 sm:w-24 md:w-28 opacity-80 animate-cloud-slower [animation-delay:-32s] motion-reduce:animate-none"
          />
          <Image
            src={BannerCloudImage}
            alt=""
            unoptimized
            className="absolute top-12 sm:top-16 left-0 w-20 sm:w-28 md:w-32 opacity-75 animate-cloud-slower [animation-delay:-6s] motion-reduce:animate-none"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl lg:max-w-6xl px-margin py-space-lg md:py-space-xl flex items-center">
          <div className="flex flex-col items-start max-w-[78%] sm:max-w-[60%] lg:max-w-[50%]">
            <div className="inline-flex items-center rounded-xl bg-secondary-container px-3.5 py-1.5 sm:px-4 sm:py-2 shadow-[4px_4px_0_0_rgba(104,9,12,0.95)] md:shadow-[5px_5px_0_0_rgba(104,9,12,0.95)]">
              <p className="text-[11px] sm:text-xs md:text-sm lg:text-base font-extrabold tracking-tight text-on-surface">
                Ready for a movie night?
              </p>
            </div>

            <h1 className="mt-3 sm:mt-4 text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-black uppercase tracking-tight leading-[0.95] text-on-primary [text-shadow:4px_5px_0_rgba(104,9,12,0.92)] md:[text-shadow:6px_7px_0_rgba(104,9,12,0.92)]">
              Skip the
              <br />
              Ticket Line!
            </h1>

            <a
              href="#sedang-tayang"
              className="mt-4 sm:mt-5 inline-flex items-center gap-1.5 rounded-xl md:rounded-2xl bg-secondary-container px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 text-xs sm:text-sm md:text-base font-extrabold text-on-surface shadow-[5px_5px_0_0_rgba(104,9,12,0.95)] md:shadow-[7px_7px_0_0_rgba(104,9,12,0.95)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <span>Browse Movies</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
