import React from "react";
import {assets} from "../assets/thumbnails";

function Hero() {
        const thumbs = assets.thumbnails;
  const randomImage = thumbs[Math.floor(Math.random() * thumbs.length)];
  return (
    <>
      <div className="flex flex-col sm:flex-row border border-gray-400 ">
        {/* left side */}
        <div className="w-full sm:w-1/2 flex items-center justify-center py-10 ">
          <div className="text-[#414141]">
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm md:text-base">
                OUR BESTSELLERS
              </p>
            </div>
            <h1 className="text-3xl sm:py-3 lg:text-5xl ">Latest Arrivals</h1>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <img src={randomImage}/>
      </div>
      
    </>
  );
}

export default Hero;
