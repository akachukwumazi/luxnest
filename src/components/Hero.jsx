"use client";

import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    image: "/images/hero.png",
    name: "The Grand Oasis",
    description:
      "An oceanfront sanctuary with private villa suites, award-winning spa, and bespoke experiences.",
  },
  {
    image: "/images/hotel-2.png",
    name: "Royal Azure",
    description:
      "Iconic urban regal design, Michelin-star dining, and panoramic city views from every room.",
  },
  {
    image: "/images/hotel-3.png",
    name: "Golden Sands Resort",
    description:
      "A desert retreat with sunset infinity pools, exclusive desert safaris, and premium wellness programs.",
  },
  {
    image: "/images/hotel-4.png",
    name: "Skyline Chateau",
    description:
      "A refined rooftop experience with skyline terraces, fine dining, and curated cultural tours.",
  },
  {
    image: "/images/hotel-5.png",
    name: "Seaside Verve",
    description:
      "A vibrant beachfront escape with water sports, artisan cuisine, and day-to-night entertainment.",
  },
  {
    image: "/images/hotel-1.png",
    name: "Majestic Pines",
    description:
      "A mountain hideaway offering alpine luxury, scenic hikes, and cozy fireplaces in every suite.",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-cycle slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          key={slides[activeIndex].image}
          src={slides[activeIndex].image}
          alt={`Luxury hotel ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-1000 ease-out"
          style={{ opacity: 1 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <span className="text-yellow-500 font-bold tracking-widest text-xs uppercase mb-4 block">
          {slides[activeIndex].name}
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
          {slides[activeIndex].name}
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-12">
          {slides[activeIndex].description}
        </p>
      </div>

      {/* Prev/Next Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition backdrop-blur-sm"
        aria-label="Next slide"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-20 md:bottom-60 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === activeIndex ? "bg-white" : "bg-white/40"
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}