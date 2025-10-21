import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoPlayCircleSharp } from "react-icons/io5";
import { AiOutlinePlus } from "react-icons/ai";
import { RiThumbUpFill, RiThumbDownFill } from "react-icons/ri";
import { BiChevronDown } from "react-icons/bi";
import { BsCheck } from "react-icons/bs";
import axios from "axios";
import { onAuthStateChanged } from "firebase/auth";
import { firebaseAuth } from "../utils/firebase-config";
import { useDispatch } from "react-redux";
import { removeMovieFromLiked } from "../redux";
import video from "../assets/images/STREAMBERRY.mp4";

export default React.memo(function Card({ index, movieData, isLiked = false }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [email, setEmail] = useState(undefined);

  onAuthStateChanged(firebaseAuth, (currentUser) => {
    if (currentUser) {
      setEmail(currentUser.email);
    } else navigate("/login");
  });

  const addToList = async () => {
    try {
      await axios.post("http://localhost:5000/api/user/add", {
        email,
        data: movieData,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="relative w-[230px] max-w-[230px] cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movieData.image}`}
        alt={movieData.name}
        className="rounded-sm w-full h-45 z-10 object-cover"
        onClick={() => navigate("/player")}
      />

      {isHovered && (
        <div className="absolute top-[-18vh] left-0 w-[320px] bg-[#181818] rounded-md shadow-xl z-50 transition-transform duration-300 ease-in-out">
          <div className="relative h-[140px]">
            <img
              src={`https://image.tmdb.org/t/p/w500${movieData.image}`}
              alt={movieData.name}
              className="absolute top-0 w-full h-full object-cover rounded-md z-40"
              onClick={() => navigate("/player")}
            />
            <video
              src={video}
              autoPlay
              loop
              muted
              className="absolute top-0 w-full h-full object-cover rounded-md z-50"
              onClick={() => navigate("/player")}
            />
          </div>

          <div className="p-4 flex flex-col gap-2 text-white">
            <h3
              className="text-lg font-semibold cursor-pointer truncate"
              onClick={() => navigate("/player")}
            >
              {movieData.name}
            </h3>

            <div className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <IoPlayCircleSharp
                  title="Play"
                  className="text-2xl cursor-pointer hover:text-gray-400 transition-colors"
                  onClick={() => navigate("/player")}
                />
                <RiThumbUpFill className="text-2xl cursor-pointer hover:text-gray-400 transition-colors" title="Like" />
                <RiThumbDownFill className="text-2xl cursor-pointer hover:text-gray-400 transition-colors" title="Dislike" />
                {isLiked ? (
                  <BsCheck
                    title="Remove from List"
                    className="text-2xl cursor-pointer hover:text-gray-400 transition-colors"
                    onClick={() =>
                      dispatch(
                        removeMovieFromLiked({ movieId: movieData.id, email })
                      )
                    }
                  />
                ) : (
                  <AiOutlinePlus
                    title="Add to my list"
                    className="text-2xl cursor-pointer hover:text-gray-400 transition-colors"
                    onClick={addToList}
                  />
                )}
              </div>
              <BiChevronDown className="text-2xl cursor-pointer hover:text-gray-400 transition-colors" title="More Info" />
            </div>

            <div className="flex flex-wrap text-sm text-gray-300 gap-2">
              {movieData.genres.map((genre, idx) => (
                <span key={idx} className="pr-2 border-r border-gray-600 last:border-none">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
