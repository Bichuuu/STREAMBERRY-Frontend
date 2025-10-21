import React, { useRef, useState } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import Card from "./Card";

export default React.memo(function CardSlider({ data, title }) {
  const listRef = useRef();
  const [sliderPosition, setSliderPosition] = useState(0);
  const [showControls, setShowControls] = useState(false);

  const handleDirection = (direction) => {
    let distance = listRef.current.getBoundingClientRect().x - 70;
    if (direction === "left" && sliderPosition > 0) {
      listRef.current.style.transform = `translateX(${230 + distance}px)`;
      setSliderPosition(sliderPosition - 1);
    }
    if (direction === "right" && sliderPosition < 4) {
      listRef.current.style.transform = `translateX(${-230 + distance}px)`;
      setSliderPosition(sliderPosition + 1);
    }
  };

  return (
    <div
      className="flex flex-col gap-4 relative py-8"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <h1 className="ml-12 text-white text-xl font-semibold">{title}</h1>

      <div className="relative">
        
        <div
          className={`absolute top-0 bottom-0 left-0 z-20 w-12 flex items-center justify-center text-white cursor-pointer transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}
        >
          <AiOutlineLeft
            onClick={() => handleDirection("left")}
            className="text-3xl"
          />
        </div>

        
        <div
          className="flex gap-4 ml-12 transition-transform duration-300 ease-in-out"
          ref={listRef}
        >
          {data.map((movie, index) => (
            <Card movieData={movie} index={index} key={movie.id} />
          ))}
        </div>

        
        <div
          className={`absolute top-0 bottom-0 right-0 z-20 w-12 flex items-center justify-center text-white cursor-pointer transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}
        >
          <AiOutlineRight
            onClick={() => handleDirection("right")}
            className="text-3xl"
          />
        </div>
      </div>
    </div>
  );
});
