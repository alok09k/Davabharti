'use client';
import React, { useEffect, useState } from 'react';
import test_1 from '@/assets/test_1.png';
import test_2 from '@/assets/test_2.png';
import test_3 from '@/assets/test_3.png';
import test_4 from '@/assets/test_4.png';

import mobile_1 from '@/assets/mobile_banner_1.png';
import mobile_2 from '@/assets/mobile_banner_2.png';
import mobile_3 from '@/assets/mobile_banner_3.png';
import mobile_4 from '@/assets/mobile_banner_4.png';

import dynamic from 'next/dynamic';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Image from 'next/image';

const Slider = dynamic(() => import('react-slick'), { ssr: false });

const desktopImages = [test_1, test_2, test_3, test_4];
const mobileImages = [mobile_1, mobile_2, mobile_3, mobile_4];

const HeroSectionCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    fade: true,
    cssEase: 'linear',
  };

  const images = isMobile ? mobileImages : desktopImages;

  return (
    <div className="w-full max-w-[100vw] overflow-hidden md:px-6 lg:px-0 relative">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="w-full">
            <Image
              src={image}
              alt={`hero_${index + 1}`}
              className="w-full h-[180px] sm:h-[280px]"
              priority
            />
          </div>
        ))}
      </Slider>
      <style jsx global>{`
        .slick-dots {
          bottom: 20px !important;
          z-index: 10;
        }
        .slick-dots li {
          margin: 0 5px;
        }
        .slick-dots li button {
          width: 12px !important;
          height: 12px !important;
          border-radius: 50% !important;
          background: rgba(255, 255, 255, 0.5) !important;
          border: 2px solid white !important;
        }
        .slick-dots li button:before {
          display: none !important;
        }
        .slick-dots li.slick-active button {
          background: white !important;
        }
      `}</style>
    </div>
  );
};

export default HeroSectionCarousel;
