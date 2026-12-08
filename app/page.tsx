import { Suspense } from "react";
import { getNowPlayingMovies } from "@/lib/tmdb";
// import { FeaturedMovie } from "@/components/page-components/featured-movie";
import { MovieGrid } from "@/components/ui/movie/movie-grid";
import { FeaturedMovie } from "@/components/ui/movie/featured-movie";

async function MoviesContent() {
  const movies = await getNowPlayingMovies();

  return (
    <>
      <FeaturedMovie movie={movies[0]} />
      <MovieGrid movies={movies} />
    </>
  );
}
export default function Home() {
  return (
    <main id="main-content">
      <Suspense fallback={<div className="p-10 text-center text-muted-foreground">Loading movies...</div>}>
        <MoviesContent />
      </Suspense>
    </main>
  );
}
