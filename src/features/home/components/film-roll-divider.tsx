import Image from "next/image";
import LogoWhite from "@/assets/logo-white.webp";

const MARQUEE_ITEMS = [
  { text: "NOW SHOWING", accent: false },
  { text: "TOWA CINEMA", accent: true },
  { text: "IMAX 3D", accent: false },
  { text: "SKIP THE LINE", accent: true },
  { text: "VELVET CLASS", accent: false },
  { text: "BOOK YOUR SEAT", accent: true },
  { text: "REGULAR 2D", accent: false },
  { text: "ADMIT ONE", accent: true },
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
      {MARQUEE_ITEMS.map((item) => (
        <div
          key={item.text}
          className="flex shrink-0 items-center gap-6 sm:gap-8"
        >
          <span
            className={`text-base sm:text-xl md:text-2xl font-black tracking-[0.08em] uppercase whitespace-nowrap ${
              item.accent ? "text-secondary-container" : "text-on-primary"
            }`}
          >
            {item.text}
          </span>
          <Image
            src={LogoWhite}
            alt=""
            className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 object-contain opacity-90"
          />
        </div>
      ))}
    </div>
  );
}

export function FilmRollDivider() {
  return (
    <div
      aria-hidden="true"
      className="mt-space-xl w-full overflow-x-clip py-5 select-none"
    >
      <div className="group w-full -rotate-[1.5deg] scale-[1.03] overflow-hidden bg-primary py-3 sm:py-3.5 shadow-md">
        <div className="flex w-max animate-film-roll group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </div>
    </div>
  );
}
