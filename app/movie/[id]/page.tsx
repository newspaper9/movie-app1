import { getBookableMovie, getMovie } from "@/lib/tmdb";
import { MovieHero } from "./components/section/hero/MovieHero";
import { BookingFlow } from "./components/section/booking/BookingFlow";
import { HallLayout } from "./components/section/hall/HallLayout";

export const instant = false;

const MoviePage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;

  const listing = await getBookableMovie(id);
  const movie = await getMovie(listing.id);

  return (
    <div>
      <MovieHero movie={movie} hall={listing.hall} movieId={listing.id} dailyTime={listing.time} />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <BookingFlow key={listing.id} movieId={listing.id} title={listing.title} poster={listing.poster_path} hall={listing.hall} dailyTime={listing.time} />
      </div>
    </div>
  );
};

export default MoviePage;
