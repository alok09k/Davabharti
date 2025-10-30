'use client';

import Image from 'next/image';
import mobile from '@/assets/mobile.png';
import mobile_2 from '@/assets/mobile_2.png';
import apple_store from '@/assets/apple_store.png';
import google_play from '@/assets/google_play.png';

const Icons = [apple_store, google_play];

const AppDownloadSection = () => {
  return (
    <section className="w-full py-10 overflow-hidden bg-[#a4c2ee]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        {/* Flex wrapper */}
        <div className="flex flex-col relative lg:flex-row items-center justify-between gap-10">
          {/* Left Phone Image */}
          <div className="w-full lg:w-1/3 flex justify-center">
            {/* Replace with your image */}
            <Image
              src={mobile}
              alt="App preview left"
              className="hidden lg:block absolute -bottom-[300px] w-24 sm:w-72 lg:w-72 object-contain"
            />
          </div>

          {/* Center Text */}
          <div className="flex flex-col text-center lg:text-left flex-1">
            <h2 className="text-2xl  font-bold text-black">
              Download the App for <span className="text-primary">FREE!</span>
            </h2>
            <div className="w-11/12 h-[2px] bg-black mx-auto lg:mx-0 my-4"></div>

            <p className="text-black text-sm md:text-base leading-relaxed max-w-md mx-auto lg:mx-0">
              Carry this platform in your pocket with Dava Bharti app! Explore the offers and
              thousands of products for the need of your health.
            </p>
            {/* Store Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4">
              {Icons.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt={`Store Button ${index}`}
                  className=" w-35 cursor-pointer rounded-md"
                />
              ))}
            </div>
          </div>

          {/* Right Phone Image */}
          <div className="w-full lg:w-1/3 flex justify-center">
            {/* Replace with your image */}
            <Image
              src={mobile}
              alt="App preview left"
              className="hidden lg:block rotate-180 -mt-[200px] w-24 sm:w-72 lg:w-72 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
