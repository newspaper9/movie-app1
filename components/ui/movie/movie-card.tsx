import Link from "next/link";
import { Star, Clock, ArrowUpRight } from "lucide-react";
import { GENRES } from "@/constants/genres";


export function MovieCard({ movie }: { movie: MovieListItem }) {
  const genres = movie.genre_ids.map((id) => GENRES[id]).filter(Boolean);

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card pb-4 shadow-sm transition outline-none hover:border-primary/60 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-2/3 overflow-hidden bg-muted">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
            No poster
          </div>
        )}

        {/* Gradient davhar */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />

        {/* Hall badge */}
        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold tracking-widest text-white uppercase backdrop-blur">
          Hall {movie.hall}
        </span>

        {/* Rating badge */}
        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs text-white">
          <Star size={12} className="fill-white" aria-hidden="true" />
          {movie.vote_average.toFixed(1)}
        </span>

        {/* Sum: baruun dood bulan, hover deer garch irne */}
        <span className="absolute right-3 bottom-3 rounded-full bg-primary p-2 text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="line-clamp-2 text-base leading-snug font-semibold">
          {movie.title}
        </h3>
        <p className="mb-3 mt-1 text-xs text-muted-foreground">
          {genres.join(" · ")}
        </p>
        <div className="mt-auto flex items-center gap-2 border-t border-dashed border-border pt-3 text-sm text-muted-foreground">
          <Clock size={14} aria-hidden="true" />
          Daily · {movie.time}
        </div>
      </div>
    </Link>
  );
}