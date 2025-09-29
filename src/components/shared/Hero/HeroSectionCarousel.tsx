"use client";
import React from "react";
import hero_1 from "@/assets/hero_1.png";
import hero_2 from "@/assets/hero_2.avif";
import hero_3 from "@/assets/hero_3.jpg";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

// Dynamically import react-slick
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const Images = [hero_1, hero_2, hero_3];

const HeroSectionCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    fade: true, 
    cssEase: "linear",
  };

  return (
    <div className="w-full">
      <Slider {...settings}>
        {Images.map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`hero_${index + 1}`}
            className="w-64 h-64 object-cover  shadow-md"
          />
        ))}
      </Slider>
    </div>
  );
};

export default HeroSectionCarousel;
