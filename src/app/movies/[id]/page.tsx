import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-session";
import { movieService } from "@/features/movies/services/movie-service";
import MovieDetailPage from "@/features/movies/pages/movie-detail-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const movie = await movieService.getById(id);
    return {
      title: `${movie.title} - towa`,
      description: movie.description.slice(0, 160),
      openGraph: {
        title: movie.title,
        description: movie.description.slice(0, 160),
        images: [{ url: movie.posterUrl }],
      },
    };
  } catch {
    return {
      title: "Detail Film - towa",
    };
  }
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const session = await getServerSession();
  if (!session) {
    redirect(`/sign-in?next=${encodeURIComponent(`/movies/${id}`)}`);
  }

  return <MovieDetailPage id={id} />;
}
