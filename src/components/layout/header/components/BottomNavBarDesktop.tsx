// "use client";
// import React from "react";
// import { usePathname } from "next/navigation";
// import { IoIosArrowDown } from "react-icons/io";

// interface CategoryItem {
//   id: number;
//   name: string;
//   href: string;
// }

// interface BottomNavBarDesktopProps {
//   name: string;
//   items: CategoryItem[];
// }

// function BottomNavBarDesktop({ catagories }: { catagories: BottomNavBarDesktopProps[] }) {
//   const pathname = usePathname();

//   // Show only on the homepage "/"
//   if (pathname !== "/") return null;

//   return (
//     <div className="hidden md:block bg-white border-b shadow-sm">
//       <div className="mx-auto px-4">
//         <div className="flex items-center justify-center space-x-6">
//           {catagories.map((category, index) => (
//             <div key={category.name} className="relative group py-4 flex-shrink-0">
//               {/* Category Name */}
//               <div className="flex items-center text-gray-800 font-medium text-md gap-1 whitespace-nowrap cursor-pointer hover:text-blue-600">
//                 {category.name} <IoIosArrowDown className="h-3 w-3" />
//               </div>

//               {/* Dropdown Content BELOW category */}
//               <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 py-2 z-50 border border-gray-200">
//                 {category.items.map((item) => (
//                   <a
//                     key={item.id}
//                     href={item.href}
//                     className="block px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {item.name}
//                   </a>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BottomNavBarDesktop;

//after bug fixed 22-10-25
'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import { IoIosArrowDown } from 'react-icons/io';
import { useAppSelector } from '@/store/hooks';

interface SubCategoryItem {
  id: string;
  name: string;
}

interface CategoryItem {
  id: string;
  name: string;
  is_active: boolean;
  imageUrl: string;
  sub_category_count: number;
  subcategories: SubCategoryItem[];
}

function BottomNavBarDesktop() {
  const pathname = usePathname();
  const { items: categories, loading } = useAppSelector((state) => state.categories);

  // Show only on the homepage "/"
  if (pathname !== '/') return null;

  // Filter only active categories and those with subcategories
  const activeCategoriesWithSubcategories = categories.filter(
    (category) => category.is_active && category.subcategories.length > 0
  );

  // Convert categories to the format needed for the nav bar
  const navCategories = activeCategoriesWithSubcategories.map((category) => ({
    name: category.name,
    items: category.subcategories.map((subCategory) => ({
      id: subCategory.id,
      name: subCategory.name,
      href: `/medicines?subCategoryIds=${subCategory.id}`,
    })),
  }));

  if (loading) {
    return (
      <div className="hidden md:block bg-white border-b shadow-sm">
        <div className="mx-auto px-4">
          <div className="flex items-center justify-center space-x-6 py-4">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="h-6 bg-gray-200 rounded w-24 animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (navCategories.length === 0) {
    return null;
  }

  return (
    <div className="hidden md:block bg-white border-b shadow-sm">
      <div className="mx-auto px-4">
        <div className="flex items-center justify-center space-x-6">
          {navCategories.map((category, index) => (
            <div key={`${category.name}-${index}`} className="relative group py-4 flex-shrink-0">
              {/* Category Name */}
              <div className="flex items-center text-gray-800 font-medium text-md gap-1 whitespace-nowrap cursor-pointer hover:text-blue-600">
                {category.name} <IoIosArrowDown className="h-3 w-3" />
              </div>

              {/* Dropdown Content BELOW category */}
              <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 py-2 z-50 border border-gray-200">
                {category.items.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BottomNavBarDesktop;
