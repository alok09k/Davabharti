// src/components/shared/ProductCarouselClient.tsx
'use client';
import dynamic from 'next/dynamic';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const Slider = dynamic(() => import('react-slick'), { ssr: false });
// ✅ Custom arrow components
const NextArrow = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
               bg-gray-400 text-white p-3 rounded-full shadow-md 
               transition
               opacity-100 md:opacity-0 md:group-hover:opacity-100"
  >
    <FaArrowRight />
  </button>
);

const PrevArrow = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
               bg-gray-400 text-white p-3 rounded-full shadow-md 
               transition
               opacity-100 md:opacity-0 md:group-hover:opacity-100"
  >
    <FaArrowLeft />
  </button>
);

export default function ProductCarouselClient({ initialProducts }: any) {
   const [hydrated, setHydrated] = useState(false);
    useEffect(() => setHydrated(true), []);
  
    if (!hydrated) return null;
  console.log(initialProducts)
  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024, // laptop and below
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640, // mobile devices
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 group relative">
        <h2 className="font-manrope font-bold text-4xl text-black mb-8 max-lg:text-center">
          Product list
        </h2>

        {/* ✅ Arrows now detect group-hover */}
        <Slider {...settings}>
          {initialProducts.map((product:any) => (
            <div
              key={product.id}
              className="mx-auto cursor-pointer bg-white transition-all duration-500 p-4"
            >
              <div className="">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square rounded-xl object-cover "
                />
              </div>
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h6 className="font-semibold text-xl leading-8 text-black transition-all duration-500 hover:text-indigo-600">
                    {product.name}
                  </h6>
                  <h6 className="font-semibold text-xl leading-8 text-indigo-600">
                    {product.price}
                  </h6>
                </div>
                <p className="mt-2 font-normal text-sm leading-6 text-gray-500">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};
