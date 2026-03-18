import React, { useState, useEffect } from "react";

export default function HeroSlider() {

  // Desktop slides (unchanged)
  const slides = [
    {
      image: "/images/banner 1.png",
      title: "Pure Water for Healthy Life",
      text: "Advanced RO Water Purifiers for Home & Industry",
    },
    {
      image: "/images/banner 2.png",
      title: "Clean Water Solutions",
      text: "Reliable Water Treatment Systems for Every Need",
    },
    {
      image: "/images/banner 3.png",
      title: "Trusted Water Experts",
      text: "Providing Safe Drinking Water with Modern Technology",
    }
  ];

  // Mobile slides (ONLY 2)
  const mobileSlides = [
    {
      image: "/images/Mobile-banner 1.png",
      title: "Pure Water",
      text: "Healthy Life Starts Here",
    },
    {
      image: "/images/Mobile-banner 2.png",
      title: "Clean Water",
      text: "Safe & Reliable Solutions",
    }
  ];

  // duplicate for smooth loop
  const extendedSlides = [...slides, slides[0]];
  const extendedMobileSlides = [...mobileSlides, mobileSlides[0]];

  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const activeSlides = window.innerWidth < 768 ? mobileSlides : slides;

    if (current === activeSlides.length) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(0);
      }, 700);

      setTimeout(() => {
        setTransition(true);
      }, 800);
    }
  }, [current, slides.length, mobileSlides]);

  return (
    <>
      {/* ================= MOBILE SLIDER ================= */}
      <div className="block md:hidden relative w-full h-[500px] overflow-hidden">

        <div
          className={`flex ${transition ? "transition-transform duration-700" : ""}`}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {extendedMobileSlides.map((slide, index) => (
            <div key={index} className="min-w-full relative">

              <img
                src={slide.image}
                alt="mobile slider"
                className="w-full h-[600px] object-cover"
              />

              <div className="absolute top-1/3 left-6 text-white max-w-xs">
                <h2 className="text-xl font-bold mb-2">
                  {slide.title}
                </h2>
                <p className="text-sm">
                  {slide.text}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Dashes */}
        <div className="absolute bottom-8 w-full flex justify-center gap-3">
          {mobileSlides.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 w-6 cursor-pointer ${
                current % mobileSlides.length === index
                  ? "bg-white"
                  : "bg-sky-800"
              }`}
            />
          ))}
        </div>

      </div>

      {/* ================= DESKTOP SLIDER ================= */}
      <div className="hidden md:block relative w-full h-[300px] md:h-[450px] lg:h-[500px] overflow-hidden">

        <div
          className={`flex ${transition ? "transition-transform duration-700" : ""}`}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {extendedSlides.map((slide, index) => (
            <div key={index} className="min-w-full relative">

              <img
                src={slide.image}
                alt="slider"
                className="w-full h-[300px] md:h-[450px] lg:h-[500px] object-cover"
              />

              <div className="absolute top-1/3 left-6 md:left-16 text-cyan-800 max-w-md md:max-w-xl">

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3">
                  {slide.title}
                </h2>

                <p className="text-sm md:text-lg">
                  {slide.text}
                </p>

              </div>

            </div>
          ))}
        </div>

        {/* Dashes */}
        <div className="absolute bottom-12 w-full flex justify-center gap-3">
          {slides.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1 w-8 cursor-pointer ${
                current % slides.length === index
                  ? "bg-sky-800"
                  : "bg-white"
              }`}
            />
          ))}
        </div>

      </div>
    </>
  );
}
