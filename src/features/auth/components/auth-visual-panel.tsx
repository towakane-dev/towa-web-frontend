import Image from "next/image";
import Link from "next/link";
import LogoWhite from "@/assets/logo-white.webp";
import LogoNotFound from "@/assets/logo=not-found.webp";
import MascotWave from "@/assets/mascot-wave.webp";
import MascotCheer from "@/assets/mascot-cheer.webp";

const TICKET_CARDS = [
  {
    src: LogoNotFound,
    alt: "Maskot towa mencari kursi",
    bgClass: "bg-secondary-fixed/85",
    serial: "NO. 01",
    caption: "hmm...?",
    positionClass: "-rotate-8 translate-y-4 -mr-5 lg:-mr-7 z-10",
    delay: "[animation-delay:0s]",
    glowClass:
      "shadow-[0_14px_28px_rgba(104,9,12,0.45),0_0_18px_rgba(255,255,255,0.16)]",
  },
  {
    src: MascotWave,
    alt: "Maskot towa melambai",
    bgClass: "bg-primary-fixed/85",
    serial: "NO. 02",
    caption: "say hi!",
    positionClass: "rotate-1 -translate-y-2 z-20 scale-105",
    delay: "[animation-delay:-1.3s]",
    glowClass:
      "shadow-[0_18px_36px_rgba(104,9,12,0.5),0_0_28px_rgba(255,255,255,0.32)] ring-1 ring-on-primary/80",
  },
  {
    src: MascotCheer,
    alt: "Maskot towa bersorak",
    bgClass: "bg-surface-container",
    serial: "NO. 03",
    caption: "showtime!",
    positionClass: "rotate-8 translate-y-4 -ml-5 lg:-ml-7 z-10",
    delay: "[animation-delay:-2.6s]",
    glowClass:
      "shadow-[0_14px_28px_rgba(104,9,12,0.45),0_0_18px_rgba(255,255,255,0.16)]",
  },
];

export function AuthVisualPanel() {
  return (
    <section
      aria-label="Branding towa"
      className="relative hidden md:flex md:flex-col md:justify-between overflow-hidden bg-primary p-space-lg lg:p-12 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <div className="w-[460px] lg:w-[540px] h-[540px] lg:h-[600px] bg-linear-to-b from-on-primary/28 via-on-primary/12 to-transparent [clip-path:polygon(37%_0%,63%_0%,100%_100%,0%_100%)]" />
      </div>

      <header className="relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary rounded-lg"
        >
          <Image
            src={LogoWhite}
            alt="Logo towa"
            className="w-9 h-9 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
            priority
          />
          <span className="text-2xl lg:text-3xl font-bold text-on-primary tracking-tight leading-none lowercase">
            towa
          </span>
        </Link>
      </header>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-space-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-56 w-72 lg:h-64 lg:w-96 rounded-full bg-on-primary/20 blur-3xl"
        />

        <div className="relative flex items-center justify-center">
          {TICKET_CARDS.map((card) => (
            <div
              key={card.serial}
              className={`relative transition-transform duration-200 hover:-translate-y-2 hover:z-30 ${card.positionClass}`}
            >
              <div
                className={`relative w-36 lg:w-44 animate-pill-float motion-reduce:animate-none ${card.delay} drop-shadow-[0_14px_22px_rgba(104,9,12,0.45)]`}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-surface-container-lowest ticket-cutout ${card.glowClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-on-primary/55 via-on-primary/15 to-transparent"
                  />

                  <div className="p-2.5 pb-3">
                    <div
                      className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-outline-variant/60 p-2 ${card.bgClass}`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 h-14 w-28 rounded-full bg-on-primary/45 blur-lg"
                      />
                      <Image
                        src={card.src}
                        alt={card.alt}
                        className="relative z-10 h-24 w-24 lg:h-32 lg:w-32 object-contain"
                        priority
                      />
                    </div>
                  </div>

                  <div className="px-3">
                    <div
                      aria-hidden="true"
                      className="w-full border-t-2 border-dashed border-outline-variant"
                    />
                  </div>

                  <div className="flex h-[50px] flex-col items-center justify-center px-3 text-center">
                    <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-outline">
                      {card.serial} · TOWA
                    </p>
                    <p className="mt-0.5 text-xs font-extrabold tracking-tight text-on-surface lowercase">
                      {card.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 h-4 w-56 lg:w-72 rounded-full bg-black/30 blur-md animate-pulse motion-reduce:animate-none"
        />
      </div>
    </section>
  );
}
