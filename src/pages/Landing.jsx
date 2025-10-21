
import React, { useState } from 'react';
import Register from './Register';
import { X, ChevronDown, ChevronUp, ThumbsUp } from 'lucide-react';
import Footer from '../components/Footer';

const movieBlocks = [

  { id: 1, src: 'https://www.joblo.com/wp-content/uploads/2025/04/sketch-poster.jpg', alt: 'Sketch (2025)' },
  { id: 2, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtcnHhHBjSe9JN9sx99W_OsQ-nHHjnhGZjeA&s', alt: 'Daredevil: Born Again (2025 TV series)' },
  { id: 3, src: 'https://preview.redd.it/netflix-korean-show-sweet-home-season-2-drops-character-v0-y9obku8hif0c1.jpg?width=640&crop=smart&auto=webp&s=a7268f4859e301ff819831a10ffe458eacbbdae4', alt: 'Inception (2010)' },
  { id: 4, src: 'https://w0.peakpx.com/wallpaper/449/429/HD‑wallpaper‑stranger‑things‑netflix‑poster‑thumbnail.jpg', alt: 'Stranger Things (TV series)' },
  { id: 5, src: 'https://hips.hearstapps.com/hmg-prod/images/primary-boxcover-hd-800-1200-64ac78ec724d7.jpg?crop=1xw:1xh;center,top&resize=980:*', alt: '?' },
  { id: 6, src: 'https://static.toiimg.com/thumb/msid-121224751,width-1280,height-720,resizemode-4/121224751.jpg', alt: 'final' },
  { id: 7, src: 'https://m.media-amazon.com/images/M/MV5BZGQ5NGEyYTItMjNiMi00Y2EwLTkzOWItMjc5YjJiMjMyNTI0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', alt: 'mission possible' },
  { id: 8, src: 'https://static.toiimg.com/thumb/msid-120781626,width-1280,height-720,resizemode-4/120781626.jpg', alt: '?' },
  { id: 9, src: 'https://rukminim2.flixcart.com/image/850/1000/kz4gh3k0/poster/i/z/z/medium-dark-netflix-series-matte-finish-poster-posterpoint6123-original-imagb785hrf8hrqv.jpeg?q=90&crop=false', alt: '?' },
  { id: 10, src: 'https://m.media-amazon.com/images/I/71OQhop-4DL._UF1000,1000_QL80_.jpghttps://upload.wikimedia.org/wikipedia/en/f/f6/Ballerina_%282025_film%29_poster.jpg', alt: 'Ballerina (2025 film)' },
  { id: 11, src: 'https://images.squarespace-cdn.com/content/v1/60241cb68df65b530cd84d95/1713824139671-D9DAKEPKQFJJZ9VS6OOF/23_luca.jpg', alt: 'Luca (2021)' },
  { id: 12, src: 'https://m.media-amazon.com/images/M/MV5BOWE5ZDMyMWEtOTZjMi00YzFhLWE4OTEtNDc3MDMzZjFmMmIzXkEyXkFqcGc@._V1_.jpg', alt: '?' },
  { id: 13, src: 'https://www.dreamworks.com/storage/cms-uploads/puss-in-boots-products-digital.jpg', alt: 'Puss in Boots (DreamWorks)' },
  { id: 14, src: 'https://lumiere-a.akamaihd.net/v1/images/au_portrait_grid_marvel_logo_2025_mobile_1ad65200.png', alt: 'Marvel 2025 logo' },
  { id: 15, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-A3rFbjsyx4StmYJefdJnV3oJ0rYqWYaOKA&s', alt: '?' },
  { id: 16, src: 'https://ca-times.brightspotcdn.com/dims4/default/0561ad6/2147483647/strip/true/crop/1500x2222+0+0/resize/1200x1778!/quality/75/?url=https://california-times-brightspot.s3.amazonaws.com/b7/3d/37955d8d4b21800d19a0d2e77f5a/en-us-onepiece-teaser-luffy-vertical-27x40-rgb-pre.jpg', alt: 'One Piece poster' },
  { id: 17, src: 'https://images.meesho.com/images/products/270154226/wbbyu_512.webp', alt: '?' },
  { id: 18, src: 'https://c8.alamy.com/comp/K86JWC/anime-poster-K86JWC.jpg', alt: '?' },
  { id: 19, src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/26bd69212046981.680f3e0fd3afe.jpg', alt: '?' },
  { id: 20, src: 'https://m.media-amazon.com/images/I/91mS9pS8NnL.jpg', alt: '?' },
  { id: 21, src: 'https://resizing.flixster.com/o_sdeMbv0wnc3yDgMhF8-WIpegQ=/206x305/v2/https://resizing.flixster.com/2bkyVmLlw_8s0SzA8C1gaYNdoZY=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzJlNTkwNTIxLTM0YmYtNDgzNi1hZGFlLThjODM2ZTA5OTEzMi5qcGc=', alt: 'Unknown Poster?' },
  { id: 22, src: 'https://c4.wallpaperflare.com/wallpaper/462/216/45/movies-dark-wednesday-addams-wednesday-tv-series-movie-poster-hd-wallpaper-preview.jpg', alt: 'Wednesday (TV series)' },
  { id: 23, src: 'https://lumiere-a.akamaihd.net/v1/images/au_portrait_grid_marvel_logo_2025_mobile_1ad65200.png', alt: 'Marvel 2025 logo' },
  { id: 24, src: 'https://rukminim3.flixcart.com/image/850/1000/kri3xjk0/poster/1/n/0/large-start-up-poster-start-up-print-startup-print-startup-original-imag5a7ecghhvy2q.jpeg?q=90&crop=false', alt: 'KOREAN' },
  { id: 25, src: 'https://media.printler.com/media/photo/177412.jpg?rmode=crop&width=638&height=900', alt: '?' },
  { id: 26, src: 'https://moviesfilmsandflix.com/wp-content/uploads/2023/10/mv5bzwuxztllzgitzjfhys00ndi4ltgwodatyzninzeznjnmmzrkxkeyxkfqcgdeqxvymte0mzqwmjgz._v1_.jpg', alt: '?' },
  { id: 27, src: 'https://i.ytimg.com/vi/TPTt943Whs0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBVmIeobFGSS51vlIQrKCO_IRkAww', alt: '?' },
  { id: 28, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUW3DqXDCQLUWnvja3gU179pYIfxjcZbJNtQ&s', alt: '?' },
  { id: 29, src: 'https://korean-binge.com/wp-content/uploads/2022/04/nowwearebreakingup-poster.jpg?w=650', alt: 'Now We Are Breaking Up (K‑drama)' },
  { id: 30, src: 'https://i.pinimg.com/236x/16/79/65/167965071ddeb1285dba6462098e4b06.jpg', alt: '?' }
];


const trending = [
  { id: 1, src: 'src/assets/images/retro.jpg', title: 'Retro', year: '2020' },
  { id: 2, src: 'src/assets/images/Hit3.jpeg', title: 'HIT 3', year: '2021' },
  { id: 3, src: 'src/assets/images/ball.webp', title: 'BALLARINA', year: '2022' },
  { id: 4, src: 'src/assets/images/padakkalam.webp', title: 'PADAKKALAM', year: '2013' },
  { id: 5, src: 'src/assets/images/nov.jpg', title: 'Novocaine', year: '2023' },
  { id: 6, src: 'src/assets/images/alice.jpg', title: 'Alice In Borderland', year: '2019' },
  { id: 7, src: 'src/assets/images/g20.jpg', title: 'G 20', year: '2018' },
  { id: 8, src: 'src/assets/images/moving.jpg', title: 'Moving', year: '2020' },
  { id: 9, src: 'src/assets/images/stranger.jpg', title: 'Stranger Things', year: '2016' },
  { id: 10, src: 'src/assets/images/alcymi.jpg', title: 'Alchemy of Souls', year: '2021' },
];


const trendingMovies = trending.slice(0, 10).map(movie => ({
  ...movie,
  title: movie.title, 
  rating: (Math.random() * 2 + 7).toFixed(1),
  year: Math.floor(Math.random() * 5) + 2020,
  genre: ['Action', 'Drama', 'Thriller', 'Comedy', 'Sci-Fi'][Math.floor(Math.random() * 5)],
  description: `An epic ${movie.title.toLowerCase()} that will keep you on the edge of your seat with stunning visuals and compelling storytelling.`
}));

const faqs = [
    {
      question: "What is Streamberry?",
      answer: "Streamberry is a streaming service that offers a wide variety of award-winning TV shows, movies and documentaries on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price."
    },
    {
      question: "How much does Streamberry cost?",
      answer: "Watch Streamberry on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
    },
    {
      question: "Where can I watch?",
      answer: "Watch anywhere, anytime. Sign in with your Streamberry account to watch instantly on the web at Streamberry.com from your personal computer or on any internet-connected device that offers the Streamberry app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
    },
    {
      question: "How do I cancel?",
      answer: "Streamberry is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
    },
    {
      question: "What can I watch on Streamberry?",
      answer: "Streamberry has an extensive library of feature films, documentaries, TV shows, anime, award-winning Streamberry originals, and more. Watch as much as you want, anytime you want."
    },
    {
      question: "Is Streamberry good for kids?",
      answer: "The Streamberry Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };



const Landing = () => {
  
  const createColumn = (startIndex, count) => {
    const items = [];
    for (let i = 0; i < count * 3; i++) { 
      const block = movieBlocks[(startIndex + i) % movieBlocks.length];
      items.push({ ...block, id: `${block.id}-${i}` });
    }
    return items;
  };
 
  const [selectedMovie, setSelectedMovie] = useState(null);
  
   const [openIndex, setOpenIndex] = useState(null);

   const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const columns = [
    createColumn(0, 8),
    createColumn(8, 8),
    createColumn(16, 8),
    createColumn(24, 8),
    createColumn(32, 8),
    createColumn(16, 8),
    createColumn(8, 8),
    createColumn(0, 8),
  ];



  const ImageCard = ({ block }) => (
    <div className="flex-shrink-0 rounded-lg overflow-hidden shadow-xl bg-gray-900 ring-1 ring-white/10 hover:ring-white/20 transition-all duration-100 hover:scale-105 mb-4 ">
      <img
        src={block.src}
        alt={block.alt}
        className="w-full h-auto object-cover rounded-lg"
        loading="lazy"
      />
    </div>
  );


  const TrendingCard = ({ movie }) => (
    <div
      className="relative group cursor-pointer flex-shrink-0 w-72 h-96 rounded-lg overflow-hidden shadow-2xl bg-gray-900 hover:scale-105 transition-all duration-300"
      onClick={() => setSelectedMovie(movie)}>
      <img
        src={movie.src}
        alt={movie.alt}
        className="w-full h-full object-cover"
        loading="lazy"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-bold text-lg mb-1 truncate">{movie.title}</h3>
        <p className="text-sm text-gray-300 mb-2">{movie.year} • {movie.genre}</p>
        <div className="flex items-center space-x-2">
          <span className="bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">★ {movie.rating}</span>
        </div>
      </div>
    </div>
  );

  const Modal = ({ movie, onClose }) => (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 rounded-full p-2 text-white hover:bg-black/70 transition-colors">
          <X size={24} />
        </button>

        <div className="relative h-96 overflow-hidden rounded-t-lg">
          <img
            src={movie.src}
            alt={movie.alt}
            className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-4xl font-bold mb-2">{movie.title}</h2>
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-yellow-500 text-black px-3 py-1 rounded font-bold">★ {movie.rating}</span>
              <span className="text-gray-300">{movie.year}</span>
              <span className="text-gray-300">{movie.genre}</span>
            </div>
            <div className="flex space-x-3">
              <button className="bg-red-600 text-black px-6 py-2 rounded font-semibold hover:bg-gray-200 transition-colors flex items-center space-x-2">

                <span>GET START</span>
              </button>
              <button className="bg-gray-700 text-white p-2 rounded hover:bg-gray-600 transition-colors">
                <ThumbsUp size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 text-white">
          <h3 className="text-xl font-semibold mb-3">Overview</h3>
          <p className="text-gray-300 leading-relaxed">{movie.description}</p>
        </div>
      </div>
    </div> 
  );
  

  return (
    <div className="w-full min-h-screen bg-black overflow-x-hidden">

      <div className="relative w-full h-screen overflow-hidden">       
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800/60 via-black/90 to-purple-100/30 z-10 pointer-events-none" />
        <div className="absolute inset-0 w-full h-full">
          <div
            className="w-full h-full grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-4 p-2 sm:p-4"
            style={{
              transform: 'perspective(1200px) rotateX(25deg) rotateY(-10deg) rotateZ(-40deg)',
              transformStyle: 'preserve-3d',
            }}>
            {columns.map((column, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'animate-float-up' : 'animate-float-down'}`}
                style={{
                  animationDelay: `${index * 0}s`,
                }}>
                {column.map((block) => (
                  <ImageCard key={block.id} block={block} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute z-50 top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <Register />
          </div>
        </div>
      </div>
      <div className="bg-gray-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Trending Now</h2>
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-6 pb-4">
              {trendingMovies.map((movie) => (
                <TrendingCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedMovie && (
        <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      
      <div className="bg-gray-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="flex mb-8 pb-4 max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">More Reasons to Join</h1>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-purple-600 to-gray-900 p-6 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-4">Enjoy on your TV</h1>
            <p className="text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum officiis, eos totam, modi fugiat aliquam in rerum unde, explicabo quia temporibus perspiciatis tenetur veniam ea ab a commodi quidem sit?</p>
            <div className='mt-4 text-3xl'>🍿 😁👍🤣</div>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-gray-900 p-6 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-4">Download your shows to watch offline</h1>
            <p className="text-gray-300">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem amet soluta inventore, culpa labore voluptate veritatis laudantium architecto doloremque velit impedit.</p>
             <div className='mt-4 text-3xl'>📥🚀🧑‍💻</div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-gray-900 p-6 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-4">Watch everywhere</h1>
            <p className="text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi consequatur impedit tempore mollitia possimus incidunt, sequi cumque officia veritatis quidem perferendis deleniti exercitationem temporibus accusamus esse ullam officiis a modi..</p>
             <div className='mt-4 text-3xl'>😃😎🏠🏢</div>
          </div>
        </div>
      </div>

       <div className="bg-gray-950 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-800 transition-colors duration-200">
                <span className="text-white text-lg font-medium pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-white flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-white flex-shrink-0" size={24} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 border-t border-gray-800">
                  <p className="text-gray-300 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 bg-gray-800 text-white rounded border border-gray-700 focus:border-purple-500 focus:outline-none"/>
            <button className="bg-red-600 text-white px-6 py-3 rounded font-semibold hover:bg-red-700 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>

<Footer/>

    </div>

  );
};

export default Landing;