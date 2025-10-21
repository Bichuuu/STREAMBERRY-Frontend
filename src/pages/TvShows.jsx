import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { fetchMovies, getGenres } from '../redux';
import { onAuthStateChanged } from "firebase/auth";
import { firebaseAuth } from "../utils/firebase-config";
import Slider from "../components/Slider";
import NotAvailable from "../components/NotAvailable";
import NavBar from '../components/NavBar';
import SelectGenre from "../components/SelectGenre";

function TvShows() {
  const [isScrolled, setIsScrolled] = useState(false);
  const movies = useSelector((state) => state.streamberry.movies);
  const genres = useSelector((state) => state.streamberry.genres);
  const genresLoaded = useSelector((state) => state.streamberry.genresLoaded);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getGenres());
  }, []);

  useEffect(() => {
    if (genresLoaded) {
      dispatch(fetchMovies({ genres, type: "tv" }));
    }
  }, [genresLoaded]);

//   onAuthStateChanged(firebaseAuth, (currentUser) => {
//     // if (currentUser) setUser(currentUser.uid);
//     // else navigate("/login");
//   });
useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
      if (!currentUser) navigate("/login");
    });
    return () => unsubscribe();
  }, [navigate]); 
  
  window.onscroll = () => {
    setIsScrolled(window.pageYOffset === 0 ? false : true);
    return () => (window.onscroll = null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
  
      <div className="relative z-50 bg-black/80 backdrop-blur-md border-b border-gray-800/50">
        <NavBar isScrolled={isScrolled} />
      </div>
      
      <main className="relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 space-y-6">
              <div className="text-center lg:text-left mt-8">
                <p className="text-gray-400 text-lg max-w-2xl">
                  Discover your next favorite TV Shows from our curated collection.
                </p>
              </div>
              
              <div className="flex justify-center lg:justify-start">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50">
                  <SelectGenre genres={genres} type="tv" />
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              {movies.length ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl" />
                  <div className="relative bg-gray-900/30 backdrop-blur-sm rounded-3xl p-6 border border-gray-700/30">
                    <Slider movies={movies} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-2xl animate-pulse" />
                    <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                      <NotAvailable />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />
      </main>
    </div>
  );
}

export default TvShows;