export function BannerCinemaProps() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Golden cinema ticket — lower-right of mascot */}
      <div className="hidden sm:block absolute -right-2 md:-right-8 bottom-24 rotate-12 drop-shadow-[4px_5px_0_rgba(104,9,12,0.55)]">
        <svg className="w-12 h-9 md:w-16 md:h-11" viewBox="0 0 64 44" fill="none">
          <path
            d="M6 4h52a2 2 0 0 1 2 2v10a6 6 0 0 0 0 12v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V28a6 6 0 0 0 0-12V6a2 2 0 0 1 2-2Z"
            fill="#FFD94A"
            stroke="#141B2B"
            strokeWidth="3"
          />
          <line x1="22" y1="6" x2="22" y2="38" stroke="#141B2B" strokeWidth="2.5" strokeDasharray="4 4" />
          <path d="M35 16l10 6-10 6V16Z" fill="#BB0016" />
        </svg>
      </div>

      {/* Film clapperboard — top-left of mascot */}
      <div className="hidden md:block absolute -left-12 lg:-left-16 top-4 -rotate-12 drop-shadow-[4px_5px_0_rgba(104,9,12,0.55)]">
        <svg className="w-12 h-12 lg:w-14 lg:h-14" viewBox="0 0 56 56" fill="none">
          <rect x="6" y="20" width="44" height="30" rx="5" fill="#141B2B" stroke="#FFF6E5" strokeWidth="2.5" />
          <path d="M6 18l42-8 2 10-42 8-2-10Z" fill="#FFF6E5" stroke="#141B2B" strokeWidth="2.5" />
          <path d="M16 16l4 9M28 14l4 9M40 12l4 9" stroke="#BB0016" strokeWidth="3.5" />
          <line x1="14" y1="32" x2="42" y2="32" stroke="#FFD94A" strokeWidth="3" strokeLinecap="round" />
          <line x1="14" y1="40" x2="32" y2="40" stroke="#FFF6E5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Popcorn tub — top-right of mascot */}
      <div className="hidden sm:block absolute -right-4 md:-right-8 top-4 md:top-6 rotate-12 drop-shadow-[4px_5px_0_rgba(104,9,12,0.55)]">
        <svg className="w-11 h-14 md:w-14 md:h-16" viewBox="0 0 56 68" fill="none">
          <circle cx="20" cy="18" r="8" fill="#FFF6E5" stroke="#141B2B" strokeWidth="2.5" />
          <circle cx="30" cy="14" r="9" fill="#FFD94A" stroke="#141B2B" strokeWidth="2.5" />
          <circle cx="38" cy="19" r="7.5" fill="#FFF6E5" stroke="#141B2B" strokeWidth="2.5" />
          <path d="M12 24h32l-4 38H16l-4-38Z" fill="#FFF6E5" stroke="#141B2B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M21 25l1.5 36M35 25l-1.5 36" stroke="#E0292C" strokeWidth="5" />
        </svg>
      </div>

      {/* Sparkle accents */}
      <svg
        className="hidden sm:block absolute -left-4 bottom-12 w-5 h-5 text-secondary-container"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
      </svg>
      <svg
        className="hidden md:block absolute -right-2 bottom-20 w-4 h-4 text-on-primary"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
      </svg>
    </div>
  );
}
