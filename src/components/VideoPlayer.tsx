import { useEffect, useState } from 'react';
import { Movie, Video } from '../types';

interface Props {
  movie: Movie;
  video: Video | null;
  onClose: () => void;
}

export const VideoPlayer = ({ movie, video, onClose }: Props) => {
  const [p, setP] = useState(false);
  const [t, setT] = useState(0);

  useEffect(() => {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    });

    const timer = setInterval(() => {
      setT((prev) => prev + 1);
    }, 1000);
  }, [onClose]);

  const handlePlayPause = () => {
    setP(!p);
  };

  const togglePlay = () => {
    setP(!p);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center"
      style={{ zIndex: 9999 }}
    >
      <div className="relative w-full max-w-5xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl"
          style={{ zIndex: 1 }}
        >
          ✕
        </button>

        <div className="bg-gray-900 p-4">
          <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
            {video ? (
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${video.key}?autoplay=${p ? 1 : 0}`}
                title={movie.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              />
            ) : (
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white">
                <p>No trailer available</p>
              </div>
            )}
          </div>

          <div className="mt-4">
            <h2 className="text-2xl font-bold text-white">{movie.title}</h2>
            <p className="text-gray-400 mt-2">{movie.overview}</p>

            <div className="mt-2 text-sm text-gray-500">
              Playing for: {t} seconds
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={handlePlayPause}
                className="bg-red-600 text-white px-4 py-2"
                style={{ borderRadius: '4px' }}
              >
                {p ? 'Pause' : 'Play'}
              </button>

              <button
                onClick={togglePlay}
                className="bg-gray-600 text-white px-4 py-2"
                style={{ borderRadius: '4px' }}
              >
                Toggle
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
