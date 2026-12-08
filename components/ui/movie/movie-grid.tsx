"use client";

import { useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { HallFilter } from "@/components/ui/movie/hall-filter";
import { MovieCard } from "./movie-card";

export function MovieGrid({ movies }: { movies: MovieListItem[] }) {
  const [hall, setHall] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = movies.filter((m) => {
    const matchesHall = hall === "All" || m.hall === hall;
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return matchesHall && matchesSearch;
  });

  return (
    <section id="now-showing" className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-12 sm:w-11/12 sm:px-0">
      <div className="mb-6 flex flex-col gap-4 border-b border-border/40 pb-6">
        {/* Mur 1: Now showing + Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-3xl font-sans font-bold tracking-tight">Now showing</h2>
            <span className="text-sm text-muted-foreground">{filtered.length} movies</span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find your next movie..." className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-10 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-ring" />
            {search && (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear search" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mur 2: Hall filter */}
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="size-4 font-medium text-muted-foreground" aria-hidden="true" />
          <HallFilter value={hall} onChange={setHall} />
        </div>
      </div>

      {/* Kino oldku bol */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-muted-foreground">No movies found matching your filter.</div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-5">
          {filtered.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      )}
    </section>
  );
}
