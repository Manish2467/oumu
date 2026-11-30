import React, { useState } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { resource1, resource2, resource3, resource4, resource5, resource6 } from "../assets/";

const SLIDES = [resource1, resource2, resource3, resource4, resource5, resource6];

const CarouselSlider = () => {
  const [progress, setProgress] = useState(100 / SLIDES.length);

  return (
    <div className="oumu-splide relative overflow-hidden rounded-[14px] bg-forest-2">
      <Splide
        aria-label="OUMU in pictures"
        options={{ type: "fade", rewind: true, arrows: true, pagination: false, autoplay: true, interval: 5000, height: "auto" }}
        onMove={(splide) => setProgress(((splide.index + 1) / SLIDES.length) * 100)}
      >
        {SLIDES.map((src, i) => (
          <SplideSlide key={src}>
            <img src={src} alt={`OUMU trade gallery ${i + 1}`} className="h-72 w-full object-cover sm:h-[420px] lg:h-[520px]" />
          </SplideSlide>
        ))}
      </Splide>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
        <div className="h-full bg-lime transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
};

export default CarouselSlider;
