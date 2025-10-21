// import React from "react";
// import { useSelector } from "react-redux";
// import { selectFilteredMovies } from "../redux/index"; // adjust if needed

// const Movie = () => {
//   const movies = useSelector(selectFilteredMovies);

//   if (!movies || movies.length === 0) {
//     return (
//       <div className="flex justify-center items-center h-[60vh] text-white text-xl">
//         No movies found.
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 bg-black min-h-screen pt-20">
//       {movies.map((movie) => (
//         <div
//           key={movie.id}
//           className="bg-gray-900 rounded overflow-hidden shadow-lg hover:scale-105 transition-transform duration-200"
//         >
//           <img
//             src={`https://image.tmdb.org/t/p/w500${movie.image}`}
//             alt={movie.name}
//             className="w-full h-64 object-cover"
//           />
//           <div className="p-2 text-white text-center">
//             <h2 className="text-sm font-semibold truncate">{movie.name}</h2>
//             <p className="text-xs text-gray-400">
//               {movie.genres.join(", ")}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Movie;
