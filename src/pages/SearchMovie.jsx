import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

// Placeholder for TMDB API call (replace with your API key)
const fetchMovieDetails = async (movieId) => {
  const apiKey = 'f2ab4fcbe7ed3e91ddeee0838fc34704'; // Replace with your TMDB API key
  const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&append_to_response=videos`);
  const data = await response.json();
  return data;
};

const SearchMovie = () => {
  const { id } = useParams(); // Get movie ID from URL
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);
      } catch (err) {
        setError('Failed to load movie details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [id]);

  if (loading) return <div className="flex items-center justify-center h-screen text-white">Loading...</div>;
  if (error) return <div className="flex items-center justify-center h-screen text-red-500">{error}</div>;
  if (!movie) return null;

  const { title, overview, poster_path, vote_average, release_date, videos } = movie;
  const trailerKey = videos?.results?.find(video => video.type === 'Trailer')?.key;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Movie Background and Overlay */}
      <div
        className="relative w-full h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage: poster_path
            ? `url(https://image.tmdb.org/t/p/original${poster_path})`
            : 'url(/placeholder-movie-bg.jpg)', // Fallback image
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">{title || 'Untitled'}</h1>
            <p className="text-gray-300 mb-4">{overview || 'No overview available.'}</p>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-yellow-400">★ {vote_average || 'N/A'}/10</span>
              <span className="text-gray-400">{release_date?.split('-')[0] || 'N/A'}</span>
            </div>
            <div className="flex gap-4">
              {trailerKey && (
                <button
                  onClick={() => navigate(`/player?videoId=${trailerKey}`)} // Navigate to player with trailer
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
                >
                  <Play className="w-5 h-5" /> Play Trailer
                </button>
              )}
              <button
                onClick={() => navigate(-1)} // Go back to previous page
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold mb-4">Details</h2>
        <p className="text-gray-300">{overview || 'No additional details available.'}</p>
      </div>
    </div>
  );
};

export default SearchMovie;