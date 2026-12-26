'use client';

import React, { useState, useEffect } from 'react';
import { preload } from 'react-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const slides = [
  {
    id: 1,
    image: '/slider-image-3.avif',
    mobileImage: '/mobile-slider/first.webp',
    mobileWidth: 655,
    mobileHeight: 800,
    alt: 'Hair Transplant Legacy northern india 1988',
  },
  {
    id: 2,
    image: '/slider-image-2.avif',
    mobileImage: '/mobile-slider/second.webp',
    mobileWidth: 876,
    mobileHeight: 1079,
    alt: 'Skin & Hair Care Ludhiana',
  },
  {
    id: 3,
    image: '/slider-image-1.avif',
    mobileImage: '/mobile-slider/third.webp',
    mobileWidth: 653,
    mobileHeight: 800,
    alt: 'Effective Acne Treatment Plans',
  },
];

const HeroSlide = ({ slide, isFirst, isActive }) => (
  <div
    className={`w-full transition-opacity duration-200 ease-out ${
      isActive ? 'opacity-100 z-10 relative' : 'opacity-0 z-0 absolute inset-0 pointer-events-none'
    }`}
  >
    <picture>
      <source media="(min-width: 768px)" srcSet={slide.image} width={1919} height={557} />
      <img
        src={slide.mobileImage}
        alt={slide.alt}
        width={slide.mobileWidth}
        height={slide.mobileHeight}
        loading={isFirst ? 'eager' : 'lazy'}
        fetchPriority={isFirst ? 'high' : 'low'}
        decoding={isFirst ? 'sync' : 'async'}
        className="w-full h-auto object-cover object-center"
      />
    </picture>
    <div className="absolute inset-0 bg-black/20"></div>
  </div>
);

const Hero = () => {
  preload('/mobile-slider/first.webp', {
    as: 'image',
    fetchPriority: 'high',
    media: '(max-width: 767px)',
  });
  preload('/slider-image-3.avif', {
    as: 'image',
    fetchPriority: 'high',
    media: '(min-width: 768px)',
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadExtraSlides, setLoadExtraSlides] = useState(false);

  const nextSlide = () => {
    setLoadExtraSlides(true);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setLoadExtraSlides(true);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    let slideTimer;
    const startDelay = setTimeout(() => {
      setLoadExtraSlides(true);
      slideTimer = setInterval(() => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 6000);
    }, 10000);
    return () => {
      clearTimeout(startDelay);
      if (slideTimer) clearInterval(slideTimer);
    };
  }, []);

  const visibleSlides = loadExtraSlides ? slides : [slides[0]];

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="relative w-full">
        {visibleSlides.map((slide, index) => (
          <HeroSlide
            key={slide.id}
            slide={slide}
            isFirst={index === 0}
            isActive={index === currentSlide}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 inset-y-0 z-30 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={prevSlide}
            className="pointer-events-auto bg-transparent text-white/80 hover:text-white transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Previous Slide"
          >
            <FaChevronLeft className="text-2xl md:text-3xl" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="pointer-events-auto bg-transparent text-white/80 hover:text-white transition-colors p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Next Slide"
          >
            <FaChevronRight className="text-2xl md:text-3xl" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
