import Image from "next/image";
import Link from "next/link";
import LogoWhite from "@/assets/logo-white.webp";

const EXPLORE_LINKS = [
  { label: "Now Showing", href: "/" },
  { label: "My Orders", href: "/orders" },
  { label: "Notifications", href: "/notifications" },
  { label: "Sign In", href: "/sign-in" },
];

const INFO_ITEMS = [
  { label: "About towa", href: "/#about-towa-heading" },
  { label: "Contact Us", href: "mailto:help@towa.id" },
  { label: "Privacy Policy", href: null },
  { label: "Terms & Conditions", href: null },
];

export function HomeFooter() {
  return (
    <footer className="w-full bg-primary text-on-primary">
      <div className="mx-auto w-full max-w-2xl lg:max-w-6xl px-margin py-12">
        <div className="grid grid-cols-1 gap-space-xl sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <Image
                src={LogoWhite}
                alt="towa logo"
                className="h-8 w-8 object-contain"
              />
              <span className="text-2xl font-extrabold tracking-tight text-on-primary lowercase">
                towa
              </span>
            </Link>
            <p className="max-w-[240px] text-xs sm:text-sm leading-relaxed text-on-primary">
              Your go-to cinema ticketing platform. Discover what&apos;s now
              showing, check studio schedules, and pick your favorite seats in
              seconds.
            </p>
          </div>

          <nav aria-label="Explore towa" className="flex flex-col gap-3.5">
            {EXPLORE_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="w-fit text-xs font-semibold tracking-wider uppercase text-on-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary rounded"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="towa Information" className="flex flex-col gap-3.5">
            {INFO_ITEMS.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="w-fit text-xs font-semibold tracking-wider uppercase text-on-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary rounded"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.label}
                  className="w-fit text-xs font-semibold tracking-wider uppercase text-on-primary"
                >
                  {item.label}
                </span>
              ),
            )}
          </nav>

          <div>
            <h2 className="text-xs font-bold tracking-wider uppercase text-on-primary">
              towa Support
            </h2>
            <a
              href="mailto:help@towa.id"
              className="mt-2 inline-block text-xs font-medium tracking-wide uppercase text-on-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary rounded"
            >
              E-MAIL : HELP@TOWA.ID
            </a>

            <h2 className="mt-6 text-xs font-bold tracking-wider uppercase text-on-primary">
              Follow Us
            </h2>
            <div className="mt-3 flex items-center gap-4 text-on-primary">
              <span aria-label="Instagram" className="transition-opacity hover:opacity-80">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <span aria-label="YouTube" className="transition-opacity hover:opacity-80">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </span>
              <span aria-label="Facebook" className="transition-opacity hover:opacity-80">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </span>
              <span aria-label="X" className="transition-opacity hover:opacity-80">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-on-primary/15 px-margin py-4 text-center">
        <p className="text-[11px] font-semibold tracking-wider uppercase text-on-primary">
          2026 TOWA CINEMA. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
