import Image from "next/image";
import { formatDuration } from "@/lib/format";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlayIcon, StarIcon } from "@hugeicons/core-free-icons";

interface MovieDetailSpotlightProps {
  title: string;
  posterUrl: string;
  backdropUrl?: string;
  duration: number;
  releaseYear?: number;
  ageRating?: string;
  genres?: string[];
  rating?: number;
  reviewCount?: string;
  audienceScore?: number;
  trailerUrl?: string;
  trailerDuration?: string;
}

export function MovieDetailSpotlight({
  title,
  posterUrl,
  backdropUrl,
  duration,
  releaseYear = 2024,
  ageRating = "13+",
  genres = [],
  rating = 0,
  reviewCount = "Belum ada ulasan",
  audienceScore = 0,
  trailerUrl,
  trailerDuration,
}: MovieDetailSpotlightProps) {
  return (
    <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface">
      <div className="relative h-52 overflow-hidden sm:h-64">
        <Image
          src={backdropUrl || posterUrl}
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-surface/10" />
        {trailerUrl && (
          <a
            aria-label={`Tonton trailer resmi ${title}`}
            href={trailerUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-on-surface px-3.5 py-2 text-on-primary shadow-lg transition-transform active:scale-95"
          >
            <HugeiconsIcon icon={PlayIcon} size={14} className="fill-current" />
            <span className="font-label-md text-label-md font-bold">Trailer</span>
            {trailerDuration && (
              <span className="font-body-sm text-body-sm text-white/70">
                {trailerDuration}
              </span>
            )}
          </a>
        )}
      </div>

      <div className="relative z-10 -mt-16 flex gap-4 px-gutter sm:gap-5">
        <div className="relative h-40 w-28 shrink-0 overflow-hidden rounded-lg bg-surface-container shadow-xl sm:h-44 sm:w-32">
          <Image
            src={posterUrl}
            alt={`Poster film ${title}`}
            fill
            sizes="(max-width: 640px) 112px, 128px"
            priority
            className="object-cover"
          />
        </div>

        <div className="min-w-0 self-end pb-1">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile line-clamp-2 font-extrabold leading-tight text-on-surface">
            {title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-on-surface-variant">
            <span className="font-label-md text-label-md font-semibold">{ageRating}</span>
            <span className="text-outline">•</span>
            <span className="font-body-sm text-body-sm">{formatDuration(duration)}</span>
            <span className="text-outline">•</span>
            <span className="font-body-sm text-body-sm">{releaseYear}</span>
          </div>
          {genres.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-primary-fixed px-2 py-0.5 font-label-sm text-label-sm font-semibold text-primary"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mx-gutter mt-5 flex items-center gap-5 border-t border-outline-variant/60 py-3.5">
        <div className="flex items-center gap-1.5">
          <HugeiconsIcon icon={StarIcon} size={17} className="fill-secondary text-secondary" />
          <span className="font-label-lg text-label-lg font-bold text-on-surface">
            {rating.toFixed(1)}
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">{reviewCount}</span>
        </div>
        <div className="h-5 w-px bg-outline-variant" />
        <div className="font-body-sm text-body-sm">
          <span className="font-label-lg text-label-lg font-bold text-tertiary">
            {audienceScore}%
          </span>{" "}
          <span className="text-on-surface-variant">audience score</span>
        </div>
      </div>
    </section>
  );
}

export default MovieDetailSpotlight;
