import { api } from "@/lib/api";
import { Movie, MovieDetail } from "../types";

export const movieService = {
  getAll: () => api<Movie[]>("/movies"),
  getById: (id: string) => api<MovieDetail>(`/movies/${id}`),
};
