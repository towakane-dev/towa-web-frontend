import { notFound } from "next/navigation";
import { movieService } from "../services/movie-service";
import { ApiError } from "@/lib/api";
import { MovieDetailHeader } from "../components/movie-detail-header";
import { MovieDetailSpotlight } from "../components/movie-detail-spotlight";
import { MovieDetailSynopsis } from "../components/movie-detail-synopsis";
import { MovieDetailCast } from "../components/movie-detail-cast";
import { MovieDetailInteractive } from "../components/movie-detail-interactive";

interface MovieDetailPageProps {
  id: string;
}

export async function MovieDetailPage({ id }: MovieDetailPageProps) {
  let movie;
  try {
    movie = await movieService.getById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    notFound();
  }

  if (!movie) {
    notFound();
  }

  const releaseYear =
    movie.releaseYear ??
    (movie.createdAt ? new Date(movie.createdAt).getFullYear() : 2024);
  const price = movie.minPrice ?? 45000;

  return (
    <div className="flex flex-col min-h-screen bg-surface font-body-md text-on-surface">
      <MovieDetailHeader title={movie.title} />

      <main className="flex-1 flex flex-col relative w-full max-w-3xl mx-auto pb-28">
        <MovieDetailSpotlight
          title={movie.title}
          posterUrl={movie.posterUrl}
          backdropUrl={movie.backdropUrl ?? undefined}
          duration={movie.duration}
          releaseYear={releaseYear}
          ageRating={movie.ageRating ?? undefined}
          genres={movie.genres ?? undefined}
          rating={movie.rating ?? undefined}
          reviewCount={
            movie.reviewCount != null ? String(movie.reviewCount) : undefined
          }
          audienceScore={movie.audienceScore ?? undefined}
          trailerUrl={movie.trailerUrl ?? undefined}
          trailerDuration={movie.trailerDuration ?? undefined}
        />

        <MovieDetailSynopsis
          description={movie.description}
          viewerMilestone={movie.viewerMilestone ?? undefined}
        />

        <MovieDetailCast cast={movie.cast} />

        <MovieDetailInteractive
          movieId={movie.id}
          minPrice={price}
          cinemas={movie.cinemas}
          dates={movie.dates}
        />
      </main>
    </div>
  );
}

export default MovieDetailPage;
