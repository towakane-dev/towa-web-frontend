import { movieService } from "../../movies/services/movie-service";
import type { Movie } from "../../movies/types";
// import SearchFilterBar from "../components/search-filter-bar";
import { FeaturedMovieBanner } from "../components/featured-movie-banner";
import MovieTabs from "../components/movie-tabs";
import { FilmRollDivider } from "../components/film-roll-divider";
import { HomeAboutSection } from "../components/home-about-section";
import { HomeFooter } from "../components/home-footer";

export async function HomePage() {
  let movies: Movie[] = [];
  try {
    movies = await movieService.getAll();
  } catch {
  }

  return (
    <main className="flex flex-col bg-surface min-h-screen">
      {/* <SearchFilterBar /> */}
      <FeaturedMovieBanner />
      <div className="mt-space-md md:mt-space-lg">
        <MovieTabs movies={movies} />
      </div>
      <FilmRollDivider />
      <HomeAboutSection />
      <div className="mt-auto pt-space-xl">
        <HomeFooter />
      </div>
    </main>
  );
}

export default HomePage;
