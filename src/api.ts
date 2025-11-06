import { Movie, Video } from './types';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const getMovs = async (category: string): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=en-US&page=1`
  );
  const data = await response.json();
  return data.results;
};

export const getMovs2 = async (category: string, page: number): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=en-US&page=${page}`
  );
  const data = await response.json();
  return data.results;
};

export const getVids = async (movieId: number): Promise<Video[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
  );
  const data = await response.json();
  return data.results;
};

export const fetchMovies = async (type: string) => {
  const res = await fetch(
    `${BASE_URL}/movie/${type}?api_key=${API_KEY}&language=en-US&page=1`
  );
  const d = await res.json();
  return d.results;
};
