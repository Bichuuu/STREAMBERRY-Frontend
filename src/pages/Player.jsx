import React from "react";
import { BsArrowLeft } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import video from "../assets/images/STREAMBERRY.mp4";

export default function Player() {
  const navigate = useNavigate();
  
  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <div className="relative w-full h-full">
        <div className="absolute top-6 left-6 z-20">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-12 h-12 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70 transition-all duration-200 backdrop-blur-sm"
          >
            <BsArrowLeft className="text-2xl" />
          </button>
        </div>
        
        <video 
          src={video} 
          autoPlay 
          loop 
          controls 
          muted 
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}