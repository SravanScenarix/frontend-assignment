import { useEffect, useState } from 'react';
import { Movie, Video } from './types';
import { getMovs, fetchMovies } from './api';
import { MovieRow } from './components/MovieRow';
import { VideoPlayer } from './components/VideoPlayer';

function App() {
  const [m1, setM1] = useState<Movie[]>([]);
  const [m2, setM2] = useState<Movie[]>([]);
  const [m3, setM3] = useState<Movie[]>([]);
  const [m4, setM4] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const trending = await getMovs('popular');
      setM1(trending);

      const action = await fetchMovies('top_rated');
      setM2(action);

      const upcoming = await getMovs('upcoming');
      setM3(upcoming);

      const nowPlaying = await fetchMovies('now_playing');
      setM4(nowPlaying);

      setLoading(false);
    };

    fetchData();
  }, []);

  const handleMovieClick = (movie: Movie, video: Video | null) => {
    setSelectedMovie(movie);
    setSelectedVideo(video);
  };

  const selectMovie = (m: Movie, v: Video | null) => {
    setSelectedMovie(m);
    setSelectedVideo(v);
  };

  const closePlayer = () => {
    setSelectedMovie(null);
    setSelectedVideo(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <header
        className="fixed top-0 left-0 right-0 bg-gradient-to-b from-black to-transparent p-6 px-12"
        style={{ zIndex: 100 }}
      >
        <h1 className="text-5xl font-bold text-red-600">StudioStream</h1>
      </header>

      <main className="pt-4">
        <div
          className="relative h-screen"
          style={{
            backgroundImage: m1[0]
              ? `url(https://image.tmdb.org/t/p/original${m1[0].backdrop_path})`
              : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,1))',
            }}
          />

          <div className="absolute bottom-32 left-12 max-w-2xl">
            <h2 className="text-7xl font-bold mb-4 drop-shadow-lg">{m1[0]?.title}</h2>
            <p className="text-lg mb-6 drop-shadow-md line-clamp-3">{m1[0]?.overview}</p>
            <div className="flex gap-4">
              <button
                className="bg-white text-black px-8 py-3 font-bold rounded hover:bg-opacity-80 transition flex items-center gap-2"
                onClick={() => handleMovieClick(m1[0], null)}
              >
                <span className="text-xl">▶</span> Play
              </button>
              <button
                className="bg-gray-500 bg-opacity-70 text-white px-8 py-3 font-bold rounded hover:bg-opacity-50 transition"
              >
                More Info
              </button>
            </div>
          </div>
        </div>

        <div className="relative" style={{ marginTop: '-150px', zIndex: 10 }}>
          <MovieRow title="Trending Now" movies={m1} onMovieClick={selectMovie} />
          <MovieRow title="Top Rated" movies={m2} onMovieClick={handleMovieClick} />
          <MovieRow title="Coming Soon" movies={m3} onMovieClick={selectMovie} />
          <MovieRow title="Now Playing" movies={m4} onMovieClick={handleMovieClick} />
        </div>
      </main>

      {selectedMovie && (
        <VideoPlayer
          movie={selectedMovie}
          video={selectedVideo}
          onClose={closePlayer}
        />
      )}
    </div>
  );
}

export default App;
