import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/constants/hall";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const api_key = process.env.TMDB_API_KEY;

    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${api_key}`, { next: { revalidate: 3600 } });

    const result = await response.json();

    return result;
  } catch (error) {
    throw error;
  }
};
const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.slice(0, hallIds.length * SHOWTIMES.length).map((movie, index) => ({ ...movie, ...getSlot(index) }));
});
export function getImageUrl(path: string | null, size: string) {
  if (path === null) {
    return null;
  }
  return "https://image.tmdb.org/t/p/" + size + path;
}

import { notFound } from "next/navigation";

export const getBookableMovie = async (id: string) => {
  const movies = await getNowPlayingMovies();
  const listing = movies.find((m) => m.id === Number(id));

  if (!listing) notFound();

  return listing; // id, title, poster_path, hall, time
};

export const getMovie = async (id: number): Promise<MovieDetailsData> => {
  const apiKey = process.env.TMDB_API_KEY;
  const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&append_to_response=credits,videos`, { next: { revalidate: 3600 } });

  if (!response.ok) {
    throw new Error("Failed to load movie");
  }

  const data = await response.json();

  const trailer = data.videos?.results?.find((v: { site: string; type: string }) => v.site === "YouTube" && v.type === "Trailer");

  return {
    title: data.title,
    overview: data.overview,
    backdrop_path: data.backdrop_path,
    poster_path: data.poster_path,
    vote_average: data.vote_average,
    genre_ids: (data.genres ?? []).map((g: { id: number }) => g.id),
    runtime: data.runtime ?? 0,
    cast: (data.credits?.cast ?? []).slice(0, 5).map((p: { name: string }) => p.name),
    trailerUrl: trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null,
  };
};
