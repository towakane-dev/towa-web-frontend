import Link from "next/link";
import Image from "next/image";
import type { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      className="w-40 sm:w-44 md:w-[calc((100%-1.75rem)/3)] lg:w-[calc((100%-3.75rem)/4)] shrink-0 snap-start flex flex-col group transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl"
    >
      <div className="relative w-full aspect-[2/3] rounded-2xl bg-surface-container overflow-hidden shadow-sm transition-shadow duration-200 group-hover:shadow-md">
        <Image
          src={movie.posterUrl}
          alt={movie.title}
          fill
          sizes="(max-width: 768px) 176px, (max-width: 1024px) 220px, 280px"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h3 className="mt-3 px-0.5 text-title-md md:text-headline-md text-on-surface font-bold uppercase leading-snug truncate transition-colors duration-200 group-hover:text-primary">
        {movie.title}
      </h3>
    </Link>
  );
}

export default MovieCard;
