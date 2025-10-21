import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Bell, LogOut } from 'lucide-react';
import { signOut } from "firebase/auth";
import logo from '../assets/images/logo.png'; 
import { firebaseAuth } from "../utils/firebase-config";
import { onAuthStateChanged} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';


const NavBar = ({ isScrolled: propIsScrolled }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [showSearch, setShowSearch] = useState(false);
  const [inputHover, setInputHover] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (propIsScrolled !== undefined) {
      setIsScrolled(propIsScrolled);
    }
  }, [propIsScrolled]);


  onAuthStateChanged(firebaseAuth, (currentUser) => {
    if (!currentUser) navigate("/login");
  });

  const navItems = [
    { name: 'Home', href: '/home' },
    { name: 'TV Shows', href: '/tv-shows' },
    { name: 'Movies', href: '/movies' },
    { name: 'MyList', href: '/mylist' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50  ${
      isScrolled 
        ? 'backdrop-blur-mxl bg-black/100 shadow-2xl' 
        : 'backdrop-blur-md bg-white/1 border-b border-white/10' }`}>
      <div className="absolute inset-0 pointer-events-none" />

      <div className="relative max-w-1xl mx-auto px-4 sm:px-6 lg:px-8 rounded-xl">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              <div className="relative w-100 h-50 ">
                <img 
                  src={logo} 
                  alt="Logo" 
                  className="w-full h-full object-contain p-1"/>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-white/80 hover:text-white transition-all duration-300 group">
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-0 rounded-lg bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-100" />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </a>
            ))}
          </div>
          <div 
            className={`
              flex items-center gap-2 transition-all duration-300 ease-in-out
              ${showSearch 
                ? 'border border-white bg-black/60 backdrop-blur-sm px-3 py-2 rounded-sm' 
                : 'px-1'}`}>
             <button
              onFocus={() => setShowSearch(true)}
              onBlur={() => {
                if (!inputHover) {
                  setShowSearch(false);}}}
              className="bg-transparent border-none cursor-pointer focus:outline-none group">
              <Search 
                className="w-5 h-5 text-white group-hover:text-gray-300 transition-colors duration-200"/>
            </button>

              <input
              type="text"
              placeholder="Search"
              className={`
                bg-transparent border-none text-white placeholder-gray-400
                focus:outline-none transition-all duration-300 ease-in-out
                ${showSearch 
                  ? 'w-64 opacity-100 visible px-2' 
                  : 'w-0 opacity-0 invisible'}`}
              onMouseEnter={() => setInputHover(true)}
              onMouseLeave={() => setInputHover(false)}
              onBlur={() => {
                setShowSearch(false);
                setInputHover(false);}}/>
  <button
            onClick={() => signOut(firebaseAuth)}
            className="bg-transparent border-none cursor-pointer focus:outline-none group p-2 hover:bg-white/10 rounded-full transition-all duration-200">
            <LogOut 
              className="w-5 h-5 text-red-500 group-hover:text-red-400 transition-colors duration-200"/>
          </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300">
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobilemenu */}
        <div className={`lg:hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 pb-6' 
            : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="pt-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 text-white/80 hover:text-white rounded-lg bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}>
                {item.name}
              </a>))}
            
            {/* Mobileactions */}
            <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
              <button className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </nav>
  );
};

export default NavBar;



// import React, { useState, useEffect } from 'react';
// import { Menu, X, Search, LogOut } from 'lucide-react';
// import { signOut, onAuthStateChanged } from 'firebase/auth';
// import { firebaseAuth } from "../utils/firebase-config";
// import { useNavigate } from 'react-router-dom';
// import logo from '../assets/images/logo.png';
// import { useDispatch } from 'react-redux';
// import { setSearchTerm } from '../redux/index'; // adjust path if needed

// const NavBar = ({ isScrolled: propIsScrolled }) => {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [showSearch, setShowSearch] = useState(false);
//   const [inputHover, setInputHover] = useState(false);

//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     if (propIsScrolled !== undefined) {
//       setIsScrolled(propIsScrolled);
//     }
//   }, [propIsScrolled]);

//   onAuthStateChanged(firebaseAuth, (currentUser) => {
//     if (!currentUser) navigate("/login");
//   });

//   const navItems = [
//     { name: 'Home', href: '/home' },
//     { name: 'TV Shows', href: '/tv-shows' },
//     { name: 'Movies', href: '/movies' },
//     { name: 'MyList', href: '/mylist' },
//   ];

//   const handleSearchChange = (e) => {
//     dispatch(setSearchTerm(e.target.value));
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       navigate("/movie");
//     }
//   };

//   return (
//     <nav className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'backdrop-blur-mxl bg-black/100 shadow-2xl' : 'backdrop-blur-md bg-white/1 border-b border-white/10'}`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">

//           {/* Logo */}
//           <div className="flex items-center space-x-3">
//             <img src={logo} alt="Logo" className="h-10 w-auto object-contain" />
//           </div>

//           {/* Desktop Nav */}
//           <div className="hidden lg:flex items-center space-x-6">
//             {navItems.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 className="text-white hover:text-gray-300 transition duration-200 text-sm font-medium"
//               >
//                 {item.name}
//               </a>
//             ))}
//           </div>

//           {/* Search, SignOut, Mobile Toggle */}
//           <div className="flex items-center space-x-2">

//             <div className={`relative transition-all duration-300 ${showSearch ? 'w-48 sm:w-64' : 'w-8'}`}>
//               <input
//                 type="text"
//                 placeholder="Search Movies..."
//                 onChange={handleSearchChange}
//                 onKeyDown={handleKeyDown}
//                 onFocus={() => setShowSearch(true)}
//                 onBlur={() => setShowSearch(false)}
//                 className={`bg-black/70 border border-white text-white rounded px-2 py-1 placeholder-gray-400 focus:outline-none transition-all duration-300 w-full ${showSearch ? 'opacity-100' : 'opacity-0'}`}
//               />
//               <Search className="absolute top-1.5 left-1.5 w-5 h-5 text-white pointer-events-none" />
//             </div>

//             <button onClick={() => signOut(firebaseAuth)} className="hover:bg-white/10 rounded p-2 transition">
//               <LogOut className="w-5 h-5 text-red-500 hover:text-red-400" />
//             </button>

//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="lg:hidden p-2 rounded bg-white/10 border border-white/20 text-white hover:bg-white/20 transition"
//             >
//               {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="lg:hidden mt-2 bg-black/90 p-4 rounded shadow space-y-2">
//             {navItems.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className="block text-white hover:text-gray-300 py-2 text-sm"
//               >
//                 {item.name}
//               </a>
//             ))}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default NavBar;
