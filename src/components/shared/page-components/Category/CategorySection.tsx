'use client';
import React, { useEffect } from 'react';
import CategoryCarousel from './CategoryCarousel';
import must_have from '@/assets/skin_care.webp';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCategories } from '@/features/categories/categoriesThunks';

const CategorySection = () => {
  const dispatch = useAppDispatch();
  const { items: categories } = useAppSelector((s) => s.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="py-12 bg-white sm:py-16 lg:py-20">
      <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-18">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Shop by <span className="text-primary">Categories</span>
        </h2>

        {/* ✅ Static grid for SEO */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 sr-only">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col items-center text-center p-4 transition"
            >
              {/* ✅ Correct Next.js Image usage */}
              <div className="relative w-32 h-32 mb-3 border border-gray-200 rounded-md overflow-hidden">
                <Image
                  src={must_have}
                  alt={category.name}
                  fill
                  priority={true} // 👈 boolean, not string or false
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover p-4"
                />
              </div>
              <p className="text-gray-800 font-medium">{category.name}</p>
            </div>
          ))}
        </div>

        {/* ✅ Carousel view */}
        <div>
          <CategoryCarousel categories={categories} />
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
