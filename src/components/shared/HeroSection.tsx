"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import hero_1 from '@/assets/hero_1.png';
import hero_2 from '@/assets/hero_2.avif';
import hero_3 from '@/assets/hero_3.jpg';

const images = [hero_1, hero_2, hero_3];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[400px]  overflow-hidden">
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <Image src={img} alt="images" fill className="object-cover" />
                </div>
            ))}

            <div className="absolute bottom-4 left-1/2 cursor-pointer -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? "bg-white" : "bg-gray-400"
                            }`}
                    />
                ))}
            </div>
        </div>

    );
};

export default Hero;
