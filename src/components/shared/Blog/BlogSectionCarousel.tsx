"use client";
import React from "react";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Dynamically import react-slick
const Slider = dynamic(() => import("react-slick"), { ssr: false });

interface Blog {
  id: number;
  title: string;
  description: string;
  image: any;
}

const BlogSectionCarousel = ({ blogs }: { blogs: Blog[] }) => {
  const settings = {
    dots: false, // ✅ remove dots
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 800,
    autoplaySpeed: 3000,
    cssEase: "linear",
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="w-full relative">
      <Slider {...settings}>
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden mx-2 p-4"
          >
            {/* Blog Image */}
            <div className="relative w-full h-56">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover rounded-t-lg"
              />
            </div>

            {/* Blog Content */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 line-clamp-2">
                {blog.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                {blog.description}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

// ✅ Custom Prev Button
function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute -left-4 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow hover:bg-gray-700 z-10"
    >
      <FaArrowLeft />
    </button>
  );
}

// ✅ Custom Next Button
function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute -right-4 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow hover:bg-gray-700 z-10"
    >
      <FaArrowRight />
    </button>
  );
}

export default BlogSectionCarousel;
