'use client';

import React, { useState, useEffect } from 'react';
import { getImageProps } from 'next/image';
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

const HeroSlide = ({ slide, isFirst, isActive }) => {
  const common = {
    alt: slide.alt,
    sizes: '100vw',
    quality: 80,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    width: 1919,
    height: 557,
    src: slide.image,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileRest },
  } = getImageProps({
    ...common,
    width: slide.mobileWidth,
    height: slide.mobileHeight,
    src: slide.mobileImage,
  });

  return (
    <div
      className={`w-full transition-opacity duration-1000 ease-in-out ${
        isActive ? 'opacity-100 z-10 relative' : 'opacity-0 z-0 absolute inset-0'
      }`}
    >
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} width={1919} height={557} />
        <img
          {...mobileRest}
          srcSet={mobileSrcSet}
          loading={isFirst ? 'eager' : 'lazy'}
          fetchPriority={isFirst ? 'high' : undefined}
          decoding="async"
          className="w-full h-auto object-cover object-center"
        />
      </picture>
      <div className="absolute inset-0 bg-black/20"></div>
    </div>
  );
};

const Hero = () => {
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
    const mountTimer = setTimeout(() => setLoadExtraSlides(true), 2500);
    const slideTimer = setInterval(() => {
      setLoadExtraSlides(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => {
      clearTimeout(mountTimer);
      clearInterval(slideTimer);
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
            className="pointer-events-auto bg-transparent text-white/75 hover:text-white transition-colors p-2"
            aria-label="Previous Slide"
          >
            <FaChevronLeft className="text-2xl md:text-3xl" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="pointer-events-auto bg-transparent text-white/75 hover:text-white transition-colors p-2"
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
