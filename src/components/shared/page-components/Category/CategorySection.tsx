'use client'
import React, { useEffect } from "react";
import CategoryCarousel from "./CategoryCarousel";
import must_have from '@/assets/skin_care.webp'
import Image from "next/image";
import { useDispatch } from "react-redux";
import { fetchCategories } from "@/features/categories/categoriesThunks";
import { useAppDispatch, useAppSelector } from "@/store/hooks";



const CategorySection = () => {

  const { items: categories } = useAppSelector((s) => s.categories);
  console.log('test_1', categories);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchCategories());
  }, []);


  return (
    <div className="py-12 bg-white sm:py-16 lg:py-20">
      <div className="px-4 mx-auto max-w-8xl sm:px-6 lg:px-18">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          Shop by <span className="text-primary">Categories</span>
        </h2>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 sr-only">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col items-center text-center p-4  transition"
            >
              <Image
                src={must_have}
                alt={category.name}
                className="px-5 py-10 object-cover mb-3  border-1 border-gray-200"
              />
              <p className="text-gray-800 font-medium">{category.name}</p>
            </div>
          ))}
        </div>
        <div>
            <CategoryCarousel categories={categories}  />
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
