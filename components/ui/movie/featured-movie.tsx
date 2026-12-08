import Link from "next/link";
import { Star, Armchair, ArrowRight, CalendarDays } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getImageUrl } from "@/lib/tmdb";
import { GENRES } from "@/constants/genres";

export function FeaturedMovie({ movie }: { movie: MovieListItem }) {
  let backdrop = getImageUrl(movie.backdrop_path, "original");

  if (backdrop === null) {
    backdrop = getImageUrl(movie.poster_path, "w780");
  }
  const genres = movie.genre_ids.map((id) => GENRES[id]).filter(Boolean);
  //   const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null;

  return (
    <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
      {backdrop && <img src={backdrop} alt="" sizes="100vw" className="absolute object-cover object-top opacity-90" />}

      {/* 2dawhrgradient */}
      <div className="absolute inset-0  bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent" />

      {/* text */}
      <div className="relative flex min-h-104 max-w-3xl flex-col items-start justify-end px-6 object-cover py-12 sm:px-12 md:min-h-124 md:py-16 ">
        <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-stone-100 uppercase">
          <span className="h-0.5 w-8 bg-red-800" />
          Featured screening
        </p>

        <h1 className="max-w-2xl text-5xl font-black leading-none tracking-tighter sm:text-7xl">{movie.title}</h1>

        <div className="mt-5 flex items-center gap-3 text-sm text-zinc-300">
          <Star size={18} className="fill-white text-white" aria-hidden="true" />
          <span className="font-semibold text-white">{movie.vote_average.toFixed(1)}</span>
          <span className="text-white/30">|</span>
          <span>{genres?.join(" · ")}</span>
        </div>

        <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-7 text-zinc-300">{movie.overview}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/movie/${movie.id}`} className={cn(buttonVariants({ size: "lg" }), "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-12 bg-red-900 px-6 text-white hover:bg-red-950")}>
            <Armchair size={18} aria-hidden="true" />
            Get tickets
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Link
            href="#now-showing"
            data-slot="button"
            data-variant="outline"
            data-size="lg"
            className="group/button inline-flex shrink-0 items-center justify-center rounded-lg border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-12 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <CalendarDays size={16} aria-hidden="true" />
            Browse lineup
          </Link>
        </div>
      </div>
    </section>
  );
}
