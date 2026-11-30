import React, { useState } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import {
  resource1,
  resource2,
  resource3,
  resource4,
  resource5,
  resource6,
} from "../assets/";

const IMAGE_RESOURCES = [
  resource1,
  resource2,
  resource3,
  resource4,
  resource5,
  resource6,
];

const CarouselSlider = () => {
  const [progress, setProgress] = useState(0);

  return (
    <section className="w-full relative overflow-visible">

      {/* Splide Carousel with Arrows */}
      <Splide
        options={{
          type: "fade",
          height: "auto",
          arrows: true,
          pagination: false,
          autoplay: true,
          interval: 5000,
          rewind: true,
        }}
        onMove={(splide) => {
          const end = splide.Components.Controller.getEnd() + 1;
          const rate = Math.min((splide.index + 1) / end, 1);
          setProgress(rate * 100); // Update the progress bar width dynamically
        }}
      >
        {/* Slide 1 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[0]}
              alt="Slide 1"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>

        {/* Slide 2 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[1]}
              alt="Slide 2"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>

        {/* Slide 3 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[2]}
              alt="Slide 3"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>

        {/* Slide 4 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[3]}
              alt="Slide 4"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>

        {/* Slide 5 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[4]}
              alt="Slide 5"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>

        {/* Slide 6 */}
        <SplideSlide>
          <div className="relative w-full h-80 sm:h-[400px] lg:h-[500px]">
            <img
              src={IMAGE_RESOURCES[5]}
              alt="Slide 6"
              className="w-full h-full object-cover opacity-80 transition-opacity duration-1000 ease-in-out"
            />
          </div>
        </SplideSlide>
      </Splide>

      {/* Progress bar */}
      <div className=" absolute -bottom-1 w-full bg-gray-300 h-1">
        <div
          className=" bg-blue-500 h-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </section>
  );
};

export default CarouselSlider;
