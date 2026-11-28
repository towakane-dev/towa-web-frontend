export function MovieDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Memuat detail film"
      className="flex flex-col min-h-screen bg-surface animate-pulse"
    >
      <header className="sticky top-0 w-full z-40 pt-safe bg-surface/90 backdrop-blur-xl border-b border-outline-variant/50">
        <div className="h-16 px-gutter flex items-center justify-between">
          <div className="flex items-center gap-space-xs">
            <div className="w-11 h-11 rounded-full bg-surface-container" />
            <div className="w-32 h-5 rounded-md bg-surface-container" />
          </div>
          <div className="w-11 h-11 rounded-full bg-surface-container" />
        </div>
      </header>

      <main className="flex-1 flex flex-col relative w-full max-w-3xl mx-auto pb-28">
        <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface">
          <div className="relative h-52 sm:h-64 w-full bg-surface-container-high">
            <div className="absolute right-4 bottom-4 h-9 w-28 rounded-full bg-surface-container-highest" />
          </div>

          <div className="relative z-10 -mt-16 flex gap-4 px-gutter sm:gap-5">
            <div className="h-40 w-28 sm:h-44 sm:w-32 shrink-0 rounded-lg bg-surface-container-highest shadow-md" />
            <div className="min-w-0 flex-1 self-end pb-1 space-y-2">
              <div className="h-7 w-3/4 max-w-xs rounded-md bg-surface-container" />
              <div className="flex items-center gap-2">
                <div className="h-4 w-8 rounded bg-surface-container" />
                <div className="h-4 w-14 rounded bg-surface-container" />
                <div className="h-4 w-10 rounded bg-surface-container" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <div className="h-5 w-14 rounded-full bg-surface-container" />
                <div className="h-5 w-20 rounded-full bg-surface-container" />
                <div className="h-5 w-12 rounded-full bg-surface-container" />
              </div>
            </div>
          </div>

          <div className="mx-gutter mt-5 flex items-center gap-5 border-t border-outline-variant/60 py-3.5">
            <div className="flex items-center gap-2">
              <div className="h-5 w-12 rounded bg-surface-container" />
              <div className="h-4 w-24 rounded bg-surface-container-low" />
            </div>
            <div className="h-5 w-px bg-outline-variant/60" />
            <div className="h-5 w-32 rounded bg-surface-container" />
          </div>
        </section>

        <section className="mt-7 px-gutter">
          <div className="flex items-center justify-between mb-2">
            <div className="h-5 w-24 rounded bg-surface-container" />
            <div className="h-5 w-32 rounded-full bg-surface-container-low" />
          </div>
          <div className="rounded-xl bg-surface-container-low p-3.5 space-y-2">
            <div className="h-4 w-full rounded bg-surface-container" />
            <div className="h-4 w-11/12 rounded bg-surface-container" />
            <div className="h-4 w-3/4 rounded bg-surface-container" />
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-3 flex items-center justify-between px-gutter">
            <div className="h-5 w-40 rounded bg-surface-container" />
            <div className="h-4 w-20 rounded bg-surface-container-low" />
          </div>
          <div className="flex overflow-x-auto px-gutter gap-3 pb-1 no-scrollbar">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-20 shrink-0 gap-1.5"
              >
                <div className="h-16 w-16 rounded-full bg-surface-container" />
                <div className="h-3.5 w-16 rounded bg-surface-container" />
                <div className="h-3 w-12 rounded bg-surface-container-low" />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 px-gutter">
          <div className="flex items-center justify-between">
            <div className="h-5 w-44 rounded bg-surface-container" />
            <div className="h-8 w-24 rounded-full bg-surface-container" />
          </div>

          <div className="mt-3 flex gap-2 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-[54px] min-w-[68px] rounded-lg bg-surface-container"
              />
            ))}
          </div>

          <div className="mt-3 flex gap-2 overflow-hidden">
            <div className="h-9 w-28 shrink-0 rounded-full bg-surface-container" />
            <div className="h-9 w-24 shrink-0 rounded-full bg-surface-container" />
            <div className="h-9 w-24 shrink-0 rounded-full bg-surface-container" />
            <div className="h-9 w-24 shrink-0 rounded-full bg-surface-container" />
          </div>

          <div className="mt-4 space-y-3">
            {Array.from({ length: 2 }).map((_, cardIndex) => (
              <div
                key={cardIndex}
                className="rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="h-5 w-44 rounded bg-surface-container" />
                    <div className="h-4 w-56 rounded bg-surface-container-low" />
                  </div>
                  <div className="h-7 w-20 rounded bg-surface-container" />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {Array.from({ length: 4 }).map((_, slotIndex) => (
                    <div
                      key={slotIndex}
                      className="h-9 rounded-xl bg-surface-container"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface/95 backdrop-blur-xl border-t border-outline-variant/60">
          <div className="mx-auto w-full max-w-md md:max-w-3xl h-20 px-gutter flex items-center justify-between gap-space-md">
            <div className="space-y-1.5">
              <div className="h-3 w-16 rounded bg-surface-container-low" />
              <div className="h-6 w-28 rounded bg-surface-container" />
            </div>
            <div className="min-h-[48px] max-w-[220px] flex-1 rounded-full bg-surface-container" />
          </div>
        </aside>
      </main>
    </div>
  );
}

export default MovieDetailSkeleton;
