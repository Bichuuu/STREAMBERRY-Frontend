import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar';
import { onAuthStateChanged } from "firebase/auth";
import { firebaseAuth } from '../utils/firebase-config';
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { fetchMovies, getGenres } from '../redux';
import { FaPlay } from "react-icons/fa"
import { AiOutlineInfoCircle } from "react-icons/ai"
import Slider from '../components/Slider';

export default function Home() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const movies = useSelector((state) => state.streamberry.movies);
    const genres = useSelector((state) => state.streamberry.genres);
    const genresLoaded = useSelector((state) => state.streamberry.genresLoaded);
    
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const heroItems = [
        {
            id: 1,
            title: "Squid Game",
            description: "Hundreds of cash-strapped contestants accept an invitation to compete in children's games for a tempting prize, but the stakes are deadly.",
            backgroundImage: "https://0.soompi.io/wp-content/uploads/2025/06/19174813/Squid-Game-3.jpeg",
            category: "Action Thriller"
        },
        {
            id: 2,
            title: "Stranger Things",
            description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
            backgroundImage: "https://static1.cbrimages.com/wordpress/wp-content/uploads/2023/04/stranger-things-cartoon.jpg",
            category: "Streamberry Original"
        },
        {
            id: 3,
            title: "Inception",
            description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
            backgroundImage: "https://wallpapercat.com/w/full/e/b/6/304999-2048x1211-desktop-hd-inception-wallpaper.jpg",
            category: "Sci-Fi"
        }
    ];

    useEffect(() => {
        dispatch(getGenres());
    }, []);

    useEffect(() => {
        if (genresLoaded) {
            dispatch(fetchMovies({ genres, type: "all" }));
        }
    }, [genresLoaded]);

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroItems.length);
        }, 5000); 

        return () => clearInterval(slideInterval);
    }, [heroItems.length]);

    onAuthStateChanged(firebaseAuth, (currentUser) => {
        if (!currentUser) navigate("/login");
    });

    window.onscroll = () => {
        setIsScrolled(window.pageYOffset === 0 ? false : true);
        return () => (window.onscroll = null);
    }

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const currentItem = heroItems[currentSlide];

    return (
        <div className="bg-black">
            <NavBar isScrolled={isScrolled} />

            {/* Hero Carousel Section */}
            <div className="relative h-screen overflow-hidden">
                {/* Background Images with Transition */}
                {heroItems.map((item, index) => (
                    <div
                        key={item.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}>
                        <img
                            src={item.backgroundImage}
                            alt={item.title}
                            className="h-full w-full object-cover"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent"></div>
                    </div>
                ))}

                {/* Content Section */}
                <div className="absolute bottom-20 left-20 z-10 max-w-2xl">
                    {/* Category Badge */}
                    <div className="mb-4">
                        <span className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold">
                            {currentItem.category}
                        </span>
                    </div>

                    {/* Movie Title */}
                    <h1 className="text-white text-6xl font-bold mb-6 leading-tight">
                        {currentItem.title}
                    </h1>

                    {/* Description */}
                    <p className="text-white text-lg mb-8 leading-relaxed opacity-90">
                        {currentItem.description}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 mb-8">
                        <button
                            onClick={() => navigate("/player")}
                            className="flex items-center justify-center gap-3 text-xl rounded py-3 px-8 border-none cursor-pointer transition-all duration-200 hover:bg-gray-200 bg-white text-black font-semibold">
                            <FaPlay className="text-lg" />
                            Play
                        </button>
                        
                        <button className="flex items-center justify-center gap-3 text-xl rounded py-3 px-8 border-none cursor-pointer transition-all duration-200 hover:bg-gray-400 bg-gray-600 bg-opacity-70 text-white font-semibold">
                            <AiOutlineInfoCircle className="text-2xl" />
                            More Info
                        </button>
                    </div>

                    {/* Carousel Indicators */}
                    <div className="flex gap-3">
                        {heroItems.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all duration-300 ${
                                    index === currentSlide 
                                        ? 'bg-white' : 'bg-gray-400 hover:bg-gray-300'}`}/>
                        ))}
                    </div>
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + heroItems.length) % heroItems.length)}
                    className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200 z-10">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroItems.length)}
                    className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200 z-10">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Movies Slider */}
            <Slider movies={movies} />
        </div>
    )
}
