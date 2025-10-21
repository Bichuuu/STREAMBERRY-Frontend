import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import Landing from './pages/Landing';
import Player from './pages/Player'; 
import Movies from "./pages/Movies";
import TvShows from "./pages/TvShows";
import MyList from "./pages/MyList";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player" element={<Player />} />
        <Route path = "/movies" element= {<Movies />}/>
        <Route path = "/tv-shows" element= {<TvShows />}/>
        <Route path="/home" element={<Home />} />
        <Route path="/MyList" element={<MyList />} />
        <Route path="/" element={<Landing />} />
        <Route path="/footer" element={<Footer />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
