export type Movie = {
  id: number;
  title: string;
  backdrop_path: string;
  poster_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
};

export type Video = {
  key: string;
  site: string;
  type: string;
  name: string;
};

export type mov = Movie;
export type vid = Video;
