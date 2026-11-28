"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Movie } from "../../movies/types";
import { MovieCard } from "../../movies/components/movie-card";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

interface MovieTabsProps {
  movies: Movie[];
}

export function MovieTabs({ movies }: MovieTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = 0;
    }
    updateScrollState();

    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [movies.length, updateScrollState]);

  function handleSlide(direction: "left" | "right") {
    const el = scrollRef.current;
    if (!el) return;

    const offset = Math.max(220, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="sedang-tayang"
      className="scroll-mt-20 px-margin pt-2 pb-3 mx-auto w-full max-w-2xl lg:max-w-6xl"
    >
      <div className="mb-4">
        <h2 className="text-headline-md md:text-headline-lg font-extrabold uppercase tracking-tight text-on-surface">
          Now Showing in Cinemas
        </h2>
      </div>

      {movies.length === 0 ? (
        <p className="text-center text-on-surface-variant text-body-md py-8">
          No movies currently showing.
        </p>
      ) : (
        <div className="relative">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => handleSlide("left")}
              aria-label="Geser film ke kiri"
              className="absolute left-1 md:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface-container-lowest/95 backdrop-blur-xs border border-outline-variant shadow-md flex items-center justify-center text-on-surface hover:bg-surface-container-lowest hover:text-primary hover:shadow-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={2} />
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="flex gap-3.5 lg:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2 pt-1 -mx-margin px-margin md:mx-0 md:px-0"
          >
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {canScrollRight && (
            <button
              type="button"
              onClick={() => handleSlide("right")}
              aria-label="Geser film ke kanan"
              className="absolute right-1 md:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface-container-lowest/95 backdrop-blur-xs border border-outline-variant shadow-md flex items-center justify-center text-on-surface hover:bg-surface-container-lowest hover:text-primary hover:shadow-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default MovieTabs;
