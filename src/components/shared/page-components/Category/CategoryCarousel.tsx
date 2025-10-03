"use client";
import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { Category } from "@/types/category";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import must_have from '@/assets/skin_care.webp'



const Slider = dynamic(() => import("react-slick"), { ssr: false });

interface CategoryCarouselProps {
  categories: Category[];
}

// Custom Left Arrow
const PrevArrow = ({ onClick }: any) => (
  <button
    className="absolute -left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
    onClick={onClick}
  >
    <FaChevronLeft className="text-gray-700" />
  </button>
);

// Custom Right Arrow
const NextArrow = ({ onClick }: any) => (
  <button
    className="absolute -right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full hover:bg-gray-100"
    onClick={onClick}
  >
    <FaChevronRight className="text-gray-700" />
  </button>
);

const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ categories }) => {
  const settings = {
    dots: false,
    infinite: false, // stops at last instead of looping
    slidesToShow: 7, // laptop view
    slidesToScroll: 1,
    autoplay: false,
    speed: 500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1280, // tablets
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1024, // small tablets
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640, // mobile
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };


  const router = useRouter();
  const clickHandler = (id: string) => {
    router.push(`/medicines?categoryIds=${encodeURIComponent(id)}`);
  };



 console.log('test_2', categories);

  return (
    <div className="relative w-full max-w-[100vw]">
      <Slider {...settings}>
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex flex-col items-center justify-center text-center px-3"
          >
            <div className="w-full border border-gray-200 rounded-lg bg-white hover:shadow-md transition">
              <Image
                src={must_have}
                alt={category.name}
                width={200}
                height={200}
                className="w-full h-[160px] object-contain p-4 cursor-pointer"
                onClick={() => clickHandler(category.id)}
              />
            </div>
            <p className="text-gray-800 font-medium text-sm mt-3 cursor-pointer">
              {category.name}
            </p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CategoryCarousel;
