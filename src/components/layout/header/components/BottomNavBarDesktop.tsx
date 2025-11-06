// 'use client';
// import React from 'react';
// import { usePathname } from 'next/navigation';
// import { IoIosArrowDown } from 'react-icons/io';
// import { useAppSelector } from '@/store/hooks';

// interface SubCategoryItem {
//   id: string;
//   name: string;
// }

// interface CategoryItem {
//   id: string;
//   name: string;
//   is_active: boolean;
//   imageUrl: string;
//   sub_category_count: number;
//   subcategories?: SubCategoryItem[]; // Made optional
// }

// interface NavCategory {
//   name: string;
//   items: {
//     id: string;
//     name: string;
//     href: string;
//   }[];
// }

// function BottomNavBarDesktop() {
//   const pathname = usePathname();
//   const { items: categories = [], loading } = useAppSelector((state) => state.categories);

//   // Show only on the homepage "/"
//   if (pathname !== '/') return null;

//   // Safe filtering with null checks
//   const activeCategoriesWithSubcategories = categories.filter((category) => {
//     if (!category) return false;

//     return (
//       category.is_active && 
//       Array.isArray(category.subcategories) && 
//       category.subcategories.length > 0
//     );
//   });

//   // Convert categories to the format needed for the nav bar
//   const navCategories: NavCategory[] = activeCategoriesWithSubcategories.map((category) => ({
//     name: category.name || 'Unnamed Category',
//     items: (category.subcategories || []).map((subCategory) => ({
//       id: subCategory?.id || '',
//       name: subCategory?.name || 'Unnamed Subcategory',
//       href: `/medicines?subCategoryIds=${encodeURIComponent(subCategory?.id || '')}`,
//     })),
//   }));

//   // Loading state
//   if (loading) {
//     return (
//       <div className="hidden md:block bg-white border-b shadow-sm">
//         <div className="mx-auto px-4">
//           <div className="flex items-center justify-center space-x-6 py-4">
//             {[...Array(6)].map((_, index) => (
//               <div 
//                 key={index} 
//                 className="h-6 bg-gray-200 rounded w-24 animate-pulse"
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Don't render if no categories available
//   if (navCategories.length === 0) {
//     return null;
//   }

//   return (
//     <div className="hidden md:block bg-white border-b shadow-sm">
//       <div className="mx-auto px-4">
//         <div className="flex items-center justify-center space-x-6">
//           {navCategories.map((category, index) => (
//             <div 
//               key={`${category.name}-${index}`} 
//               className="relative group py-4 flex-shrink-0"
//             >
//               {/* Category Name */}
//               <div className="flex items-center text-gray-800 font-medium text-sm gap-1 whitespace-nowrap cursor-pointer hover:text-blue-600 transition-colors duration-200">
//                 {category.name} 
//                 <IoIosArrowDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180" />
//               </div>

//               {/* Dropdown Content BELOW category */}
//               <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 py-2 z-50 border border-gray-200">
//                 {category.items.map((item) => (
//                   <a
//                     key={item.id}
//                     href={item.href}
//                     className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors duration-200"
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
  subcategories?: SubCategoryItem[];
}

interface NavCategory {
  name: string;
  items: {
    id: string;
    name: string;
    href: string;
  }[];
}

function BottomNavBarDesktop() {
  const pathname = usePathname();
  const { items: categories = [], loading } = useAppSelector((state) => state.categories);

  // Show only on homepage "/"
  if (pathname !== '/') return null;

  // Filter: active + has at least 2 subcategories
  const activeCategoriesWithSubcategories = categories
    .filter((category) => {
      if (!category) return false;
      return (
        category.is_active &&
        Array.isArray(category.subcategories) &&
        category.subcategories.length >= 0 // ✅ only 2 or more subcategories
      );
    })
    .slice(0, 9); // ✅ limit to max 9 categories

  const navCategories: NavCategory[] = activeCategoriesWithSubcategories.map((category) => ({
    name: category.name || 'Unnamed Category',
    items: (category.subcategories || []).map((subCategory) => ({
      id: subCategory?.id || '',
      name: subCategory?.name || 'Unnamed Subcategory',
      href: `/medicines?subCategoryIds=${encodeURIComponent(subCategory?.id || '')}`,
    })),
  }));

  // Loading state
  if (loading) {
    return (
      <div className="hidden lg:block bg-white border-b shadow-sm">
        <div className="mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 py-4">
            {[...Array(9)].map((_, index) => (
              <div key={index} className="h-6 bg-gray-200 rounded w-32 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // No categories to show
  if (navCategories.length === 0) return null;

  return (
    <div className="hidden lg:block bg-white border-b shadow-sm">
      <div className="mx-auto px-4">
        <div className="flex items-center justify-center space-x-6">
          {navCategories.map((category, index) => (
            <div key={`${category.name}-${index}`} className="relative group py-4 flex-shrink-0">
              {/* Category Name */}
              <div className="flex items-center text-gray-800 font-medium text-sm gap-1 whitespace-nowrap cursor-pointer hover:text-blue-600 transition-colors duration-200">
                {category.name}
                <IoIosArrowDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180" />
              </div>

              {/* Dropdown */}
              {category.items && category.items.length > 0 && (
                <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 py-2 z-50 border border-gray-200">
                  {category.items.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BottomNavBarDesktop;
