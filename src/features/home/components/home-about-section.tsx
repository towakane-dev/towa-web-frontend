import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  FlashIcon,
  Notification02Icon,
  Search01Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import MascotCheer from "@/assets/mascot-cheer.webp";

const STUDIO_FORMATS = ["REGULAR 2D", "IMAX 3D", "VELVET CLASS"];

const FLOATING_PILLS = [
  {
    label: "Check Showtimes",
    icon: Calendar03Icon,
    desktopPosition: "md:left-8 lg:left-24 md:top-2",
    tilt: "md:-rotate-3",
    delay: "[animation-delay:0s]",
    tone: "bg-secondary-container text-on-surface shadow-[4px_4px_0_0_rgba(187,0,22,0.22)]",
  },
  {
    label: "Live Seat Map",
    icon: Search01Icon,
    desktopPosition: "md:-left-2 lg:left-4 md:top-1/2 md:-translate-y-1/2",
    tilt: "md:rotate-2",
    delay: "[animation-delay:-1.2s]",
    tone: "bg-surface-container-lowest text-on-surface border border-outline-variant shadow-[4px_4px_0_0_rgba(20,27,43,0.1)]",
  },
  {
    label: "Skip the Queue",
    icon: FlashIcon,
    desktopPosition: "md:left-10 lg:left-28 md:bottom-2",
    tilt: "md:-rotate-2",
    delay: "[animation-delay:-2.4s]",
    tone: "bg-surface-container-lowest text-on-surface border border-outline-variant shadow-[4px_4px_0_0_rgba(20,27,43,0.1)]",
  },
  {
    label: "Pick Your Seats",
    icon: Ticket02Icon,
    desktopPosition: "md:right-8 lg:right-24 md:top-2",
    tilt: "md:rotate-3",
    delay: "[animation-delay:-0.6s]",
    tone: "bg-surface-container-lowest text-on-surface border border-outline-variant shadow-[4px_4px_0_0_rgba(20,27,43,0.1)]",
  },
  {
    label: "Order Alerts",
    icon: Notification02Icon,
    desktopPosition: "md:-right-2 lg:right-4 md:top-1/2 md:-translate-y-1/2",
    tilt: "md:-rotate-2",
    delay: "[animation-delay:-1.8s]",
    tone: "bg-secondary-container text-on-surface shadow-[4px_4px_0_0_rgba(187,0,22,0.22)]",
  },
  {
    label: "Instant E-Ticket",
    icon: CheckmarkCircle02Icon,
    desktopPosition: "md:right-10 lg:right-28 md:bottom-2",
    tilt: "md:rotate-2",
    delay: "[animation-delay:-3s]",
    tone: "bg-primary text-on-primary shadow-[4px_4px_0_0_rgba(104,9,12,0.3)]",
  },
];

export function HomeAboutSection() {
  return (
    <section
      aria-labelledby="about-towa-heading"
      className="mx-auto w-full max-w-2xl lg:max-w-6xl px-margin py-space-xl md:py-16"
    >
      <div className="mb-space-lg">
        <h2
          id="about-towa-heading"
          className="text-headline-md md:text-headline-lg font-extrabold uppercase tracking-tight text-on-surface"
        >
          Meet towa
        </h2>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="relative flex w-full max-w-4xl flex-col items-center justify-center md:min-h-[300px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 md:h-72 md:w-72 rounded-full bg-primary-fixed/40 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 lg:h-72 lg:w-72 rounded-full border border-dashed border-outline-variant/80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[520px] rounded-full border border-dashed border-outline-variant/50"
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute left-[28%] top-8 h-4 w-4 text-secondary-container"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
          </svg>
          <svg
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute right-[28%] bottom-10 h-4 w-4 text-primary/70"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <Image
              src={MascotCheer}
              alt="Logo maskot towa"
              className="h-36 w-36 sm:h-44 sm:w-44 lg:h-52 lg:w-52 object-contain"
            />
            <div
              aria-hidden="true"
              className="-mt-2 h-3 w-28 sm:w-36 rounded-full bg-on-surface/10 blur-[2px]"
            />
          </div>

          <div className="mt-space-lg flex flex-wrap items-center justify-center gap-2.5 md:mt-0">
            {FLOATING_PILLS.map((pill) => (
              <div
                key={pill.label}
                className={`md:absolute z-20 ${pill.desktopPosition} ${pill.tilt}`}
              >
                <div
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold tracking-tight animate-pill-float ${pill.delay} motion-reduce:animate-none ${pill.tone}`}
                >
                  <HugeiconsIcon icon={pill.icon} size={16} strokeWidth={2.2} />
                  <span>{pill.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mt-space-lg text-headline-lg md:text-headline-xl font-black tracking-tight text-on-surface lowercase">
          towa
        </h3>
        <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-on-surface-variant">
          The simplest way to browse what&apos;s now showing, pick your favorite
          seats, and book cinema tickets straight from your screen.
        </p>

        <div className="mt-space-lg flex flex-wrap items-center justify-center gap-2">
          {STUDIO_FORMATS.map((format) => (
            <span
              key={format}
              className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-1 text-[11px] font-extrabold tracking-widest text-on-surface-variant"
            >
              {format}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
