import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchDataByGenre } from "../redux";

export default function SelectGenre({ genres, type }) {
  const dispatch = useDispatch();
  const [selectedGenre, setSelectedGenre] = useState(null);

  const handleGenreClick = (genre) => {
    setSelectedGenre(genre.id);
    dispatch(
      fetchDataByGenre({
        genres,
        genre: genre.id,
        type,
      })
    );
  };

  const handleAllClick = () => {
    setSelectedGenre(null);
    // You might want to dispatch an action to show all movies/shows
    // dispatch(fetchAllData({ type }));
  };

  return (
    <div className="w-full">
      
      <div className="relative">  
        <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-gray-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-gray-900 to-transparent z-10 pointer-events-none" />
        
        <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-2">
          {/* "All" button */}
          <button
            onClick={handleAllClick}
            className={`
              flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-medium
              transition-all duration-300 ease-in-out
              border border-gray-600/50 backdrop-blur-sm
              hover:scale-105 hover:shadow-lg hover:shadow-white/10
              ${
                selectedGenre === null
                  ? 'bg-white text-black shadow-md shadow-white/20'
                  : 'bg-gray-800/60 text-white hover:bg-gray-700/70 hover:border-gray-500'}`}>
            All
          </button>

          {/* Genre buttons */}
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => handleGenreClick(genre)}
              className={`
                flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-medium
                transition-all duration-300 ease-in-out
                border border-gray-600/50 backdrop-blur-sm
                hover:scale-105 hover:shadow-lg hover:shadow-white/10
                ${
                  selectedGenre === genre.id
                    ? 'bg-white text-black shadow-md shadow-white/20'
                    : 'bg-gray-800/60 text-white hover:bg-gray-700/70 hover:border-gray-500'
                }
              `}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}