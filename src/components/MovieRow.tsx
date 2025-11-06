import { useEffect, useState } from 'react';
import { Movie, Video } from '../types';
import { getVids } from '../api';

interface Props {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie, video: Video | null) => void;
}

export const MovieRow = ({ title, movies, onMovieClick }: Props) => {
  const [v, setV] = useState<Record<number, Video[]>>({});
  const [l, setL] = useState(true);

  useEffect(() => {
    const fetchAllVids = async () => {
      const promises = movies.map(async (m) => {
        const vids = await getVids(m.id);
        return { id: m.id, vids };
      });

      const results = await Promise.all(promises);
      const videoMap: Record<number, Video[]> = {};

      for (let i = 0; i < results.length; i++) {
        videoMap[results[i].id] = results[i].vids;
      }

      setV(videoMap);
      setL(false);
    };

    fetchAllVids();
  }, [movies]);

  const handleClick = (m: Movie) => {
    const vids = v[m.id];
    const trailer = vids?.find((vid) => vid.type === 'Trailer');
    onMovieClick(m, trailer || null);
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4 px-12">{title}</h2>

      <div className="flex overflow-x-scroll gap-2 px-12 scrollbar-hide" style={{ overflowY: 'hidden' }}>
        {movies.map((m) => (
          <div
            key={m.id}
            className="cursor-pointer flex-shrink-0 relative group transition-transform duration-300 hover:scale-105"
            onClick={() => handleClick(m)}
            style={{ width: '300px', height: '169px' }}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${m.backdrop_path}`}
              alt={m.title}
              className="w-full h-full object-cover rounded"
              style={{ display: 'block' }}
            />

            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300 rounded flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4">
                <p className="font-bold text-sm line-clamp-2">{m.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
