'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import cosmetic from '@/assets/Cosmetic.png'
import cosmetic_2 from '@/assets/Cosmetic2.png'
import winterscare from '@/assets/winterscare.png'
import { BiLeftArrowCircle, BiRightArrowCircle } from 'react-icons/bi'

const images = [cosmetic, cosmetic_2, winterscare];

const FeatureSectionSecond = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div>
      {/* Desktop Grid */}
      <div className="hidden md:flex items-center justify-between gap-5 max-w-8xl mx-auto px-4 sm:px-6 md:px-20 mt-6 sm:mt-8 md:mt-10">
        <Image src={cosmetic} alt="Cosmetic 1" className="rounded-lg shadow-md cursor-pointer" />
        <Image src={winterscare} alt="Winter Care" className="rounded-lg shadow-md cursor-pointer" />
        <Image src={cosmetic_2} alt="Cosmetic 2" className="rounded-lg shadow-md cursor-pointer" />
      </div>

      {/* Mobile Carousel */}
      <div className="relative md:hidden w-full mt-6  overflow-hidden">
        {/* Slides wrapper */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4 ">
              <Image
                src={img}
                alt={`Slide ${index}`}
                className="rounded-lg object-cover"
              />
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <BiLeftArrowCircle
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600 text-3xl cursor-pointer z-10"
        />

        {/* Right Arrow */}
        <BiRightArrowCircle
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 text-3xl cursor-pointer z-10"
        />
      </div>
    </div>
  );
};

export default FeatureSectionSecond;
