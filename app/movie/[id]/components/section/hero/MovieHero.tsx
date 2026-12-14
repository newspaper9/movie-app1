import Link from "next/link";
import { ArrowLeft, Clock, Play, Star } from "lucide-react";
import { GENRES } from "@/constants/genres";
import { TrailerButton } from "./Trailerbutton";
import { SHOWTIMES } from "@/constants/hall";
import { BookingFlow } from "../booking/BookingFlow";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const MovieHero = (props: MovieHeroProps) => {
  const genres = props.movie.genre_ids.map((id) => GENRES[id]).filter(Boolean);
  const backdrop = props.movie.backdrop_path ? `https://image.tmdb.org/t/p/original${props.movie.backdrop_path}` : null;
  const poster = props.movie.poster_path ? `https://image.tmdb.org/t/p/w500${props.movie.poster_path}` : null;

  console.log(props.movie);

  return (
    <div className="pb-20 lg:pb-0">
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        {backdrop && <img src={backdrop} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to movies
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end">
            <div className="relative hidden aspect-2/3 w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">{poster && <img src={poster} alt={`${props.movie.title} poster`} sizes="256px" className="h-full w-full object-cover" />}</div>

            <div className="max-w-2xl py-3">
              <span className="group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3! [a]:hover:bg-muted [a]:hover:text-muted-foreground border-white/20 bg-black/60 text-xs font-semibold tracking-widest text-white">HALL {props.hall}</span>

              <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">{props.movie.title}</h1>

              <p className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
                <Star size={16} className="fill-foreground" aria-hidden="true" />
                <span>{props.movie.vote_average.toFixed(1)}</span>
                {props.movie.runtime > 0 && (
                  <>
                    <span className="text-zinc-600">|</span>
                    <Clock size={16} aria-hidden="true" />
                    <span>{props.movie.runtime} min</span>
                  </>
                )}
                {genres.length > 0 && (
                  <>
                    <span className="text-zinc-600">|</span>
                    <span>{genres.join(" · ")}</span>
                  </>
                )}
              </p>

              <p className="mt-5 text-sm leading-7 text-zinc-300">{props.movie.overview}</p>

              {props.movie.cast.length > 0 && (
                <div className="mt-4 text-xs mb-5 leading-5">
                  <p className="text-xs">
                    <span className="font-semibold text-zinc-200">Starring </span>
                    <span className="text-zinc-400 ">{props.movie.cast.join(" · ")}</span>
                  </p>
                </div>
              )}

              {props.movie.trailerUrl && <TrailerButton title={props.movie.title} trailerUrl={props.movie.trailerUrl} />}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
