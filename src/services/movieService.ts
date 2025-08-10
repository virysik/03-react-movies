import movieInstance from "./config";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  results: Movie[];
}

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response = await movieInstance.get<MoviesHttpResponse>("search/movie", {
    params: { query },
  });
  return response.data.results;
};

export const imgURL = "https://image.tmdb.org/t/p/w500";
