import type { Movie } from "@/types/movie";

type MoviesResponse = {
  results: Movie[];
};

export async function fetchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({ query });
  const url = `https://api.themoviedb.org/3/search/movie?${params.toString()}`;
  const fetchData = await fetch(url, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });
  if (!fetchData.ok) {
    throw new Error("Failed to fetch movies");
  }
  const data: MoviesResponse = await fetchData.json();
  return data.results;
}
