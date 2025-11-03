// 'use client';

// import { useEffect, useState } from 'react';
// import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
// import SortingDropdown, {
//   SortOption,
//   sortOptions,
// } from '@/components/shared/sorting/SortingDropdown';
// import MedicineCard from '@/components/shared/card/MedicineCard';
// import Shimmer from '@/components/shared/shimmer/Shimmer';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { XMarkIcon } from '@heroicons/react/24/outline';
// import { ArrowUpIcon } from '@heroicons/react/24/solid';

// const LIMIT = 20;

// const Medicines = () => {
//   const dispatch = useAppDispatch();
//   const { items: medicines, loading, error, total } = useAppSelector((state) => state.medicines);

//   // ----------------- Pagination -----------------
//   const [page, setPage] = useState(0);
//   const hasMore = medicines.length < total;

//   // ----------------- Filters State -----------------
//   const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
//   const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

//   // ----------------- Sorting State -----------------
//   const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);

//   // ----------------- Scroll Button State -----------------
//   const [showScroll, setShowScroll] = useState(false);

//   // ----------------- Helper: Extract Filters -----------------
//   const getFilterParams = () => ({
//     categoryIds: appliedFilters['category']?.join(',') || undefined,
//     brand: appliedFilters['brand']?.join(',') || undefined,
//     condition: appliedFilters['condition']?.join(',') || undefined,
//     form: appliedFilters['form']?.join(',') || undefined,
//     // Add sorting parameters
//     column: selectedSort.column || undefined,
//     order_by: selectedSort.column ? selectedSort.order : undefined,
//   });

//   // ----------------- Fetch Medicines (On Filter or Sort Change) -----------------
//   useEffect(() => {
//     setPage(0); // reset page when filters or sort change
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         ...getFilterParams(),
//       })
//     );
//   }, [appliedFilters, selectedSort, dispatch]); // Added selectedSort to dependencies

//   // ----------------- Load More Handler -----------------
//   const handleLoadMore = () => {
//     const nextPage = page + 1;
//     setPage(nextPage);

//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: nextPage,
//         ...getFilterParams(),
//       })
//     );
//   };

//   // ----------------- Handle Sort Change -----------------
//   const handleSortChange = (sortOption: SortOption) => {
//     setSelectedSort(sortOption);
//   };

//   // ----------------- Scroll-to-Top -----------------
//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScroll(window.scrollY > 300);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // ----------------- Error Handling -----------------
//   useEffect(() => {
//     if (error) {
//       // You can add a toast notification here
//       // toast.error(`Failed to load medicines: ${error}`);
//     }
//   }, [error]);

//   // ----------------- Filter Chips -----------------
//   const renderChips = () => {
//     const chips: { section: string; value: string; label: string }[] = [];
//     Object.entries(appliedFilters).forEach(([sectionId, values]) => {
//       const section = filterSections.find((f) => f.id === sectionId);
//       if (!section) return;
//       values.forEach((val: string) => {
//         const option = section.options.find((o) => o.value === val);
//         if (option) chips.push({ section: sectionId, value: option.value, label: option.label });
//       });
//     });
//     return chips;
//   };

//   const chips = renderChips();

//   const removeFilter = (sectionId: string, value: string) => {
//     setAppliedFilters((prev) => {
//       const updated = { ...prev };
//       updated[sectionId] = updated[sectionId]?.filter((v) => v !== value) || [];
//       if (updated[sectionId].length === 0) delete updated[sectionId];
//       return updated;
//     });
//   };

//   const clearAll = () => setAppliedFilters({});

//   // ----------------- JSX -----------------
//   return (
//     <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto">
//       <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
//         {/* Sidebar */}
//         <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
//           <Filter
//             appliedFilters={appliedFilters}
//             setAppliedFilters={setAppliedFilters}
//             tempFilters={tempFilters}
//             setTempFilters={setTempFilters}
//             mobileFiltersOpen={mobileFiltersOpen}
//             setMobileFiltersOpen={setMobileFiltersOpen}
//           />
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 flex flex-col">
//           {/* Header with Sorting and Chips */}
//           <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
//             {/* Chips - Left side */}
//             {chips.length > 0 ? (
//               <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
//                 <div className="flex gap-2 items-center flex-wrap overflow-x-auto whitespace-nowrap scrollbar-hidden">
//                   {chips.map((chip) => (
//                     <span
//                       key={`${chip.section}-${chip.value}`}
//                       className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-full flex-shrink-0 border border-gray-200"
//                     >
//                       {chip.label}
//                       <button
//                         onClick={() => removeFilter(chip.section, chip.value)}
//                         className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
//                       >
//                         <XMarkIcon className="h-3 w-3" />
//                       </button>
//                     </span>
//                   ))}
//                 </div>
//                 <button
//                   onClick={clearAll}
//                   className="text-sm text-red-500 underline hover:text-red-700 flex-shrink-0 sm:ml-2"
//                 >
//                   Clear All
//                 </button>
//               </div>
//             ) : (
//               <div className="flex-1" />
//             )}

//             {/* Sorting Dropdown - Right side */}
//             <div className="flex-shrink-0 flex items-center justify-between gap-4">
//               {/* Results Count - Show on desktop */}
//               <div className="text-sm text-gray-600 hidden sm:block whitespace-nowrap">
//                 {medicines.length} of {total}
//               </div>
//               <div className="flex items-center gap-2">
//                 {loading && (
//                   <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
//                 )}
//                 <SortingDropdown selectedSort={selectedSort} onSortChange={handleSortChange} />
//               </div>
//             </div>
//           </div>

//           {/* Results Count for mobile */}
//           <div className="text-sm text-gray-600 mb-4 sm:hidden">
//             Showing {medicines.length} of {total} products
//           </div>

//           {/* Product Grid */}
//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//             {medicines.map((medicine) => {
//               const mrp = parseFloat(medicine.mrp ?? '0');
//               const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
//               const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

//               return (
//                 <MedicineCard
//                   key={medicine.id}
//                   product={{
//                     id: medicine.id,
//                     name: medicine.product_name,
//                     description: medicine.packaging_size ?? '',
//                     price: `₹${salePrice.toFixed(2)}`,
//                     mrp: mrp ? `₹${mrp.toFixed(2)}` : undefined,
//                     discount: discount > 0 ? `${discount}% OFF` : undefined,
//                     rating: 4,
//                     reviewCount: 0,
//                     imageSrc: medicine.images?.[0] ?? '/placeholder.jpg',
//                     imageAlt: medicine.product_name,
//                     in_stock: medicine.in_stock,
//                     href: '#',
//                   }}
//                 />
//               );
//             })}

//             {loading &&
//               Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer
//                   key={i}
//                   className="p-2"
//                   elements={[
//                     { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
//                     { width: 'w-3/4', height: 'h-4' },
//                     { width: 'w-1/2', height: 'h-4' },
//                   ]}
//                 />
//               ))}
//           </div>

//           {/* Load More Button */}
//           {hasMore && !loading && (
//             <div className="flex justify-center mt-6 mb-12">
//               <button
//                 onClick={handleLoadMore}
//                 className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={loading}
//               >
//                 Load More
//               </button>
//             </div>
//           )}

//           {/* Error */}
//           {error && (
//             <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>
//           )}
//         </main>
//       </div>

//       {/* Scroll-to-Top Button */}
//       {showScroll && (
//         <button
//           onClick={scrollToTop}
//           title="Move To Top"
//           className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
//           aria-label="Scroll to top"
//         >
//           <ArrowUpIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Medicines;


















//-------------------------------------------------------------------
// 'use client';

// import { useEffect, useState } from 'react';
// import { useSearchParams } from 'next/navigation';
// import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
// import SortingDropdown, {
//   SortOption,
//   sortOptions,
// } from '@/components/shared/sorting/SortingDropdown';
// import MedicineCard from '@/components/shared/card/MedicineCard';
// import Shimmer from '@/components/shared/shimmer/Shimmer';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { clearMedicines } from '@/features/medicines/medicinesSlice';
// import { fetchCategories } from '@/features/categories/categoriesThunks';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { XMarkIcon } from '@heroicons/react/24/outline';
// import { ArrowUpIcon } from '@heroicons/react/24/solid';

// const LIMIT = 20;

// const Medicines = () => {
//   const dispatch = useAppDispatch();
//   const { items: medicines, loading, error, total } = useAppSelector((state) => state.medicines);
//   const { items: categories, loading: categoriesLoading } = useAppSelector((state) => state.categories);
//   const searchParams = useSearchParams();

//   // ----------------- Pagination -----------------
//   const [page, setPage] = useState(0);
//   const hasMore = medicines.length < total;

//   // ----------------- Filters State -----------------
//   const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
//   const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
//   const [isInitialLoad, setIsInitialLoad] = useState(true);

//   // ----------------- Sorting State -----------------
//   const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);

//   // ----------------- Scroll Button State -----------------
//   const [showScroll, setShowScroll] = useState(false);

//   // ----------------- Fetch categories on mount -----------------
//   useEffect(() => {
//     if (categories.length === 0 && !categoriesLoading) {
//       dispatch(fetchCategories());
//     }
//   }, [categories.length, categoriesLoading, dispatch]);

//   // ----------------- Helper: Extract Filters -----------------
//   const getFilterParams = (filters: AppliedFilters = appliedFilters) => ({
//     categoryIds: filters['category']?.join(',') || undefined,
//     subCategoryIds: filters['subCategory']?.join(',') || undefined,
//     brand: filters['brand']?.join(',') || undefined,
//     condition: filters['condition']?.join(',') || undefined,
//     form: filters['form']?.join(',') || undefined,
//     column: selectedSort.column || undefined,
//     order_by: selectedSort.column ? selectedSort.order : undefined,
//   });

//   // ----------------- Initial Load: Handle URL parameters -----------------
//   useEffect(() => {
//     if (!isInitialLoad) return;

//     // Clear medicines immediately to prevent showing old data
//     dispatch(clearMedicines());

//     const urlFilters: AppliedFilters = {};
    
//     // Handle categoryIds parameter
//     const categoryIds = searchParams.get('categoryIds');
//     if (categoryIds) {
//       urlFilters['category'] = categoryIds.split(',');
//     }
    
//     // Handle subCategoryIds parameter (from bottom nav bar)
//     const subCategoryIds = searchParams.get('subCategoryIds');
//     if (subCategoryIds) {
//       urlFilters['subCategory'] = subCategoryIds.split(',');
      
//       // If subcategory is provided but category is not, find and set the parent category
//       if (!categoryIds && categories.length > 0) {
//         const subCatIdsArray = subCategoryIds.split(',');
//         const parentCategories = new Set<string>();
        
//         subCatIdsArray.forEach(subCatId => {
//           const parentCategory = categories.find(cat => 
//             cat.subcategories?.some(subCat => subCat.id === subCatId)
//           );
//           if (parentCategory) {
//             parentCategories.add(parentCategory.id);
//           }
//         });
        
//         if (parentCategories.size > 0) {
//           urlFilters['category'] = Array.from(parentCategories);
//         }
//       }
//     }

//     // Set filters from URL
//     if (Object.keys(urlFilters).length > 0) {
//       setAppliedFilters(urlFilters);
      
//       // Fetch medicines with URL filters
//       dispatch(
//         fetchMedicines({
//           limit: LIMIT,
//           offset: 0,
//           ...getFilterParams(urlFilters),
//         })
//       );
//     } else {
//       // If no URL filters, fetch all medicines
//       dispatch(
//         fetchMedicines({
//           limit: LIMIT,
//           offset: 0,
//           ...getFilterParams({}),
//         })
//       );
//     }

//     setIsInitialLoad(false);
//   }, [searchParams, categories, dispatch, isInitialLoad]);

//   // ----------------- Fetch Medicines when filters or sort change (after initial load) -----------------
//   useEffect(() => {
//     console.log(isInitialLoad)
//     if (isInitialLoad) return;

//     setPage(0);
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         ...getFilterParams(),
//       })
//     );
//   }, [appliedFilters, selectedSort, dispatch, isInitialLoad]);

//   // ----------------- Load More Handler -----------------
//   const handleLoadMore = () => {
//     const nextPage = page + 1;
//     setPage(nextPage);

//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: nextPage * LIMIT,
//         ...getFilterParams(),
//       })
//     );
//   };

//   // ----------------- Handle Sort Change -----------------
//   const handleSortChange = (sortOption: SortOption) => {
//     setSelectedSort(sortOption);
//   };

//   // ----------------- Scroll-to-Top -----------------
//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScroll(window.scrollY > 300);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // ----------------- Error Handling -----------------
//   useEffect(() => {
//     if (error) {
//       // You can add a toast notification here
//       // toast.error(`Failed to load medicines: ${error}`);
//     }
//   }, [error]);

//   // ----------------- Filter Chips -----------------
//   const renderChips = () => {
//     const chips: { section: string; value: string; label: string }[] = [];
//     Object.entries(appliedFilters).forEach(([sectionId, values]) => {
//       const section = filterSections.find((f) => f.id === sectionId);
//       if (!section) return;
//       values.forEach((val: string) => {
//         const option = section.options.find((o) => o.value === val);
//         if (option) chips.push({ section: sectionId, value: option.value, label: option.label });
//       });
//     });
//     return chips;
//   };

//   const chips = renderChips();

//   const removeFilter = (sectionId: string, value: string) => {
//     setAppliedFilters((prev) => {
//       const updated = { ...prev };
//       updated[sectionId] = updated[sectionId]?.filter((v) => v !== value) || [];
//       if (updated[sectionId].length === 0) delete updated[sectionId];
//       return updated;
//     });
//   };

//   const clearAll = () => setAppliedFilters({});

//   // Show loading state during initial load
//   if (isInitialLoad || categoriesLoading) {
//     return (
//       <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto">
//         <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
//           {/* Sidebar */}
//           <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
//             <div className="space-y-4">
//               {[...Array(4)].map((_, i) => (
//                 <div key={i}>
//                   <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
//                   <div className="space-y-2">
//                     {[...Array(3)].map((_, j) => (
//                       <div key={j} className="h-4 bg-gray-200 rounded animate-pulse"></div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </aside>

//           {/* Main Content */}
//           <main className="flex-1 flex flex-col">
//             <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer
//                   key={i}
//                   className="p-2"
//                   elements={[
//                     { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
//                     { width: 'w-3/4', height: 'h-4' },
//                     { width: 'w-1/2', height: 'h-4' },
//                   ]}
//                 />
//               ))}
//             </div>
//           </main>
//         </div>
//       </div>
//     );
//   }

//   // ----------------- JSX -----------------
//   return (
//     <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto">
//       <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
//         {/* Sidebar */}
//         <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
//           <Filter
//             appliedFilters={appliedFilters}
//             setAppliedFilters={setAppliedFilters}
//             tempFilters={tempFilters}
//             setTempFilters={setTempFilters}
//             mobileFiltersOpen={mobileFiltersOpen}
//             setMobileFiltersOpen={setMobileFiltersOpen}
//           />
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 flex flex-col">
//           {/* Header with Sorting and Chips */}
//           <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
//             {/* Chips - Left side */}
//             {chips.length > 0 ? (
//               <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
//                 <div className="flex gap-2 items-center flex-wrap overflow-x-auto whitespace-nowrap scrollbar-hidden">
//                   {chips.map((chip) => (
//                     <span
//                       key={`${chip.section}-${chip.value}`}
//                       className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-full flex-shrink-0 border border-gray-200"
//                     >
//                       {chip.label}
//                       <button
//                         onClick={() => removeFilter(chip.section, chip.value)}
//                         className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
//                       >
//                         <XMarkIcon className="h-3 w-3" />
//                       </button>
//                     </span>
//                   ))}
//                 </div>
//                 <button
//                   onClick={clearAll}
//                   className="text-sm text-red-500 underline hover:text-red-700 flex-shrink-0 sm:ml-2"
//                 >
//                   Clear All
//                 </button>
//               </div>
//             ) : (
//               <div className="flex-1" />
//             )}

//             {/* Sorting Dropdown - Right side */}
//             <div className="flex-shrink-0 flex items-center justify-between gap-4">
//               {/* Results Count - Show on desktop */}
//               <div className="text-sm text-gray-600 hidden sm:block whitespace-nowrap">
//                 {medicines.length} of {total}
//               </div>
//               <div className="flex items-center gap-2">
//                 {loading && (
//                   <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
//                 )}
//                 <SortingDropdown selectedSort={selectedSort} onSortChange={handleSortChange} />
//               </div>
//             </div>
//           </div>

//           {/* Results Count for mobile */}
//           <div className="text-sm text-gray-600 mb-4 sm:hidden">
//             Showing {medicines.length} of {total} products
//           </div>

//           {/* Product Grid */}
//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//             {medicines.map((medicine) => {
//               const mrp = parseFloat(medicine.mrp ?? '0');
//               const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
//               const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

//               return (
//                 <MedicineCard
//                   key={medicine.id}
//                   product={{
//                     id: medicine.id,
//                     name: medicine.product_name,
//                     description: medicine.packaging_size ?? '',
//                     price: `₹${salePrice.toFixed(2)}`,
//                     mrp: mrp ? `₹${mrp.toFixed(2)}` : undefined,
//                     discount: discount > 0 ? `${discount}% OFF` : undefined,
//                     rating: 4,
//                     reviewCount: 0,
//                     imageSrc: medicine.images?.[0] ?? '/placeholder.jpg',
//                     imageAlt: medicine.product_name,
//                     in_stock: medicine.in_stock,
//                     href: '#',
//                   }}
//                 />
//               );
//             })}

//             {loading &&
//               Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer
//                   key={i}
//                   className="p-2"
//                   elements={[
//                     { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
//                     { width: 'w-3/4', height: 'h-4' },
//                     { width: 'w-1/2', height: 'h-4' },
//                   ]}
//                 />
//               ))}
//           </div>

//           {/* Load More Button */}
//           {hasMore && !loading && (
//             <div className="flex justify-center mt-6 mb-12">
//               <button
//                 onClick={handleLoadMore}
//                 className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={loading}
//               >
//                 Load More
//               </button>
//             </div>
//           )}

//           {/* Error */}
//           {error && (
//             <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>
//           )}
//         </main>
//       </div>

//       {/* Scroll-to-Top Button */}
//       {showScroll && (
//         <button
//           onClick={scrollToTop}
//           title="Move To Top"
//           className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
//           aria-label="Scroll to top"
//         >
//           <ArrowUpIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Medicines;


//-------------------------------------------------------------------------







/// workable bottom nav bar




'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
import SortingDropdown, { SortOption, sortOptions } from '@/components/shared/sorting/SortingDropdown';
import MedicineCard from '@/components/shared/card/MedicineCard';
import Shimmer from '@/components/shared/shimmer/Shimmer';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import { clearMedicines } from '@/features/medicines/medicinesSlice';
import { fetchCategories } from '@/features/categories/categoriesThunks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { ArrowUpIcon } from '@heroicons/react/24/solid';
import { GiMedicines } from "react-icons/gi";

const LIMIT = 20;

/**
 * Utility: Build query params to send to backend from filters
 */
const buildFilterParams = (filters: AppliedFilters, sort: SortOption | null = null) => {
  return {
    categoryIds: filters['category']?.join(',') || undefined,
    subCategoryIds: filters['subCategory']?.join(',') || undefined,
    brand: filters['brand']?.join(',') || undefined,
    condition: filters['condition']?.join(',') || undefined,
    form: filters['form']?.join(',') || undefined,
    column: sort?.column || undefined,
    order_by: sort?.column ? sort.order : undefined,
  };
};

/**
 * Parse AppliedFilters from URLSearchParams
 */
const parseFiltersFromSearchParams = (searchParams: URLSearchParams): AppliedFilters => {
  const out: AppliedFilters = {};
  const keys = ['categoryIds', 'subCategoryIds', 'brand', 'condition', 'form'];
  keys.forEach((k) => {
    const val = searchParams.get(k);
    if (val) {
      const mapTo = k === 'categoryIds' ? 'category' : k === 'subCategoryIds' ? 'subCategory' : k;
      out[mapTo] = val.split(',').filter(Boolean);
    }
  });
  return out;
};

const isFiltersEqual = (a: AppliedFilters, b: AppliedFilters) => {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    const va = (a[k] || []).slice().sort();
    const vb = (b[k] || []).slice().sort();
    if (va.length !== vb.length) return false;
    for (let i = 0; i < va.length; i++) if (va[i] !== vb[i]) return false;
  }
  return true;
};

const Medicines = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParamsHook = useSearchParams();

  const { items: medicines, loading, error, total } = useAppSelector((s) => s.medicines);
  const { items: categories, loading: categoriesLoading } = useAppSelector((s) => s.categories);

  // page state
  const [page, setPage] = useState(0);
  const hasMore = medicines.length < total;

  // filters & UI state
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
  const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // sort & misc
  const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);
  const [initializing, setInitializing] = useState(true); // while we parse URL & categories
  const [showScroll, setShowScroll] = useState(false);

  // refs to avoid loops
  const lastAppliedFromUrlRef = useRef<string | null>(null);
  const ignoreNextSearchParamsEffect = useRef(false);

  // Keep URLSearchParams as a stable object
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(searchParamsHook?.toString() ?? '') : new URLSearchParams();

  // ----------------- Fetch categories on mount -----------------
  useEffect(() => {
    if (categories.length === 0 && !categoriesLoading) {
      dispatch(fetchCategories());
    }
  }, [categories.length, categoriesLoading, dispatch]);

  // ----------------- INITIALIZE from URL -----------------
  // This effect runs when either the search params or categories change.
  // It waits for categories to be available if subCategoryIds are present because we may need to map parent categories.
  useEffect(() => {
    // parse from search params
    const urlFilters = parseFiltersFromSearchParams(searchParams);
    const urlKey = JSON.stringify(urlFilters);

    // If we've already initialized from the same URL, skip
    if (lastAppliedFromUrlRef.current === urlKey && !initializing) {
      return;
    }

    // If subCategory present but categories not loaded yet -> wait
    if (urlFilters['subCategory'] && urlFilters['subCategory'].length > 0 && categories.length === 0) {
      // wait for categories to load
      return;
    }

    // If subCategory present and category missing, map parents
    if ((urlFilters['subCategory']?.length ?? 0) > 0 && !urlFilters['category'] && categories.length > 0) {
      const parentCategories = new Set<string>();
      urlFilters['subCategory']!.forEach((subId) => {
        const parent = categories.find((c) => c.subcategories?.some((s) => s.id === subId));
        if (parent) parentCategories.add(parent.id);
      });
      if (parentCategories.size > 0) {
        urlFilters['category'] = Array.from(parentCategories);
      }
    }

    // mark initialization in progress
    setInitializing(true);

    // clear existing medicines to avoid showing stale data
    dispatch(clearMedicines());

    // set filters in state
    setAppliedFilters(urlFilters);
    // also set temp filters so filter UI shows same
    setTempFilters(urlFilters);

    // fetch with those filters
    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: 0,
        ...buildFilterParams(urlFilters, selectedSort),
      })
    );

    // update refs
    lastAppliedFromUrlRef.current = urlKey;
    // prevent immediate effect loops
    ignoreNextSearchParamsEffect.current = true;

    // done initializing
    setInitializing(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParamsHook?.toString(), categories.length, dispatch]); // using the hook string avoids URLSearchParams identity issues

  // ----------------- FETCH when appliedFilters or sort change (user action) -----------------
  // This effect runs when user changes filters or sort (and not during the initial URL processing).
  useEffect(() => {
    if (initializing) return;

    // fetch medicines according to current appliedFilters & sort
    setPage(0);
    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: 0,
        ...buildFilterParams(appliedFilters, selectedSort),
      })
    );

    // Update the URL to reflect current filters (shallow replace)
    // Build query string from appliedFilters
    const params = new URLSearchParams();
    if (appliedFilters['category'] && appliedFilters['category'].length > 0) {
      params.set('categoryIds', appliedFilters['category'].join(','));
    }
    if (appliedFilters['subCategory'] && appliedFilters['subCategory'].length > 0) {
      params.set('subCategoryIds', appliedFilters['subCategory'].join(','));
    }
    if (appliedFilters['brand'] && appliedFilters['brand'].length > 0) {
      params.set('brand', appliedFilters['brand'].join(','));
    }
    // add sort if needed (optional)
    if (selectedSort?.column) {
      params.set('column', selectedSort.column);
      params.set('order_by', selectedSort.order);
    }

    // Prevent rewriting the same URL repeatedly
    const newSearch = params.toString();
    if (newSearch !== (searchParamsHook?.toString() ?? '')) {
      // shallow replace to avoid full navigation
      router.replace(`/medicines${newSearch ? `?${newSearch}` : ''}`, { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedFilters, selectedSort, initializing, dispatch]);

  // ----------------- Load More -----------------
  const handleLoadMore = () => {
    const next = page + 1;
    setPage(next);
    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: next ,
        ...buildFilterParams(appliedFilters, selectedSort),
      })
    );
  };

  // ----------------- Sort handler -----------------
  const handleSortChange = (s: SortOption) => setSelectedSort(s);

  // ----------------- Filter apply / remove helpers -----------------
  const applyFilters = (filters: AppliedFilters) => {
    // When user applies from the Filter UI
    if (isFiltersEqual(filters, appliedFilters)) return;
    setAppliedFilters(filters);
    setTempFilters(filters);
  };

  const removeFilter = (sectionId: string, value: string) => {
    setAppliedFilters((prev) => {
      const updated = { ...prev };
      updated[sectionId] = updated[sectionId]?.filter((v) => v !== value) || [];
      if (updated[sectionId].length === 0) delete updated[sectionId];
      return updated;
    });
  };

  const clearAll = () => setAppliedFilters({});

  // ----------------- Scroll-to-top -----------------
  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ----------------- Loading skeleton while initializing -----------------
  if (initializing || categoriesLoading) {
    return (
      <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
          <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                  <div className="space-y-2">
                    {[...Array(3)].map((_, j) => (
                      <div key={j} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
          <main className="flex-1 flex flex-col">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Shimmer key={i} className="p-2" elements={[
                  { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
                  { width: 'w-3/4', height: 'h-4' },
                  { width: 'w-1/2', height: 'h-4' },
                ]} />
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // ----------------- render chips -----------------
  const renderChips = () => {
    const chips: { section: string; value: string; label: string }[] = [];
    Object.entries(appliedFilters).forEach(([sectionId, values]) => {
      const section = filterSections.find((f) => f.id === sectionId);
      if (!section) return;
      values.forEach((val: string) => {
        const option = section.options.find((o) => o.value === val);
        if (option) chips.push({ section: sectionId, value: option.value, label: option.label });
      });
    });
    return chips;
  };

  const chips = renderChips();

  // ----------------- JSX -----------------
  return (
    <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto md:mt-4 ">
      <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
        <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
          {/* IMPORTANT: pass appliedFilters down so Filter can mark checkboxes accordingly */}
          <Filter
            appliedFilters={appliedFilters}
            setAppliedFilters={applyFilters}
            tempFilters={tempFilters}
            setTempFilters={setTempFilters}
            mobileFiltersOpen={mobileFiltersOpen}
            setMobileFiltersOpen={setMobileFiltersOpen}
          />
        </aside>

        <main className="flex-1 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            {chips.length > 0 ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
                <div className="flex gap-2 items-center flex-wrap overflow-x-auto whitespace-nowrap scrollbar-hidden">
                  {chips.map((chip) => (
                    <span key={`${chip.section}-${chip.value}`} className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-full flex-shrink-0 border border-gray-200">
                      {chip.label}
                      <button onClick={() => removeFilter(chip.section, chip.value)} className="hover:bg-gray-200 rounded-full p-0.5 transition-colors cursor-pointer">
                        <XMarkIcon className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                {/* <button onClick={clearAll} className="text-sm text-red-500 underline hover:text-red-700 flex-shrink-0 sm:ml-2">Clear All</button> */}
              </div>
            ) : <div className="flex-1" />}

            <div className="flex-shrink-0 flex items-center justify-between gap-4">
              <div className="text-sm text-gray-600 hidden sm:block whitespace-nowrap">{medicines.length} of {total}</div>
              <div className="flex items-center gap-2">
                {loading && <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />}
                <SortingDropdown selectedSort={selectedSort} onSortChange={handleSortChange} />
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-600 mb-4 sm:hidden">Showing {medicines.length} of {total} products</div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
<<<<<<< HEAD
            {medicines.map((medicine) => {
              const mrp = parseFloat(medicine.mrp ?? '0');
              const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
              const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;
              return (
                <MedicineCard
                  key={medicine.id}
                  product={{
                    id: medicine.id,
                    name: medicine.product_name,
                    description: medicine.packaging_size ?? '',
                    price: `₹${salePrice.toFixed(2)}`,
                    mrp: mrp ? `₹${mrp.toFixed(2)}` : undefined,
                    discount: discount > 0 ? `${discount}% OFF` : undefined,
                    rating: 4,
                    reviewCount: 0,
                    imageSrc: medicine.images?.[0] ,
                    imageAlt: medicine.product_name,
                    in_stock: medicine.in_stock,
                    href: '#',
                  }}
                />
              );
            })}
=======
  {loading ? (
    Array.from({ length: 8 }).map((_, i) => (
      <Shimmer
        key={i}
        className="p-2"
        elements={[
          { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
          { width: 'w-3/4', height: 'h-4' },
          { width: 'w-1/2', height: 'h-4' },
        ]}
      />
    ))
  ) : medicines.length > 0 ? (
    medicines.map((medicine) => {
      const mrp = parseFloat(medicine.mrp ?? '0');
      const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
      const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;
      return (
        <MedicineCard
          key={medicine.id}
          product={{
            id: medicine.id,
            name: medicine.product_name,
            description: medicine.packaging_size ?? '',
            price: `₹${salePrice.toFixed(2)}`,
            mrp: mrp ? `₹${mrp.toFixed(2)}` : undefined,
            discount: discount > 0 ? `${discount}% OFF` : undefined,
            rating: 4,
            reviewCount: 0,
            imageSrc: medicine.images?.[0] ?? '/placeholder.jpg',
            imageAlt: medicine.product_name,
            in_stock: medicine.in_stock,
            href: '#',
          }}
        />
      );
    })
  ) : (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <GiMedicines className='text-5xl'/>
      <h3 className="text-xl font-semibold text-gray-700">
        No medicines found
      </h3>
      <p className="text-gray-500 mt-2">
        Try adjusting your filters or browse other categories.
      </p>
    </div>
  )}
</div>
>>>>>>> 9f28612 (fixed ui/ux issue)


          {hasMore && !loading && (
            <div className="flex justify-center mt-6 mb-12">
              <button onClick={handleLoadMore} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition" disabled={loading}>Load More</button>
            </div>
          )}

          {error && <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>}
        </main>
      </div>

      {showScroll && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Move To Top" className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50" aria-label="Scroll to top">
          <ArrowUpIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default Medicines;


















// applying virtualization 
// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
// import SortingDropdown, { SortOption, sortOptions } from '@/components/shared/sorting/SortingDropdown';
// import MedicineCard from '@/components/shared/card/MedicineCard';
// import Shimmer from '@/components/shared/shimmer/Shimmer';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { clearMedicines } from '@/features/medicines/medicinesSlice';
// import { fetchCategories } from '@/features/categories/categoriesThunks';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { XMarkIcon } from '@heroicons/react/24/outline';
// import { ArrowUpIcon } from '@heroicons/react/24/solid';
// import { Grid } from 'react-window';

// const LIMIT = 20;

// /**
//  * Utility: Build query params to send to backend from filters
//  */
// const buildFilterParams = (filters: AppliedFilters, sort: SortOption | null = null) => {
//   return {
//     categoryIds: filters['category']?.join(',') || undefined,
//     subCategoryIds: filters['subCategory']?.join(',') || undefined,
//     brand: filters['brand']?.join(',') || undefined,
//     condition: filters['condition']?.join(',') || undefined,
//     form: filters['form']?.join(',') || undefined,
//     column: sort?.column || undefined,
//     order_by: sort?.column ? sort.order : undefined,
//   };
// };

// /**
//  * Parse AppliedFilters from URLSearchParams
//  */
// const parseFiltersFromSearchParams = (searchParams: URLSearchParams): AppliedFilters => {
//   const out: AppliedFilters = {};
//   const keys = ['categoryIds', 'subCategoryIds', 'brand', 'condition', 'form'];
//   keys.forEach((k) => {
//     const val = searchParams.get(k);
//     if (val) {
//       const mapTo = k === 'categoryIds' ? 'category' : k === 'subCategoryIds' ? 'subCategory' : k;
//       out[mapTo] = val.split(',').filter(Boolean);
//     }
//   });
//   return out;
// };

// const isFiltersEqual = (a: AppliedFilters, b: AppliedFilters) => {
//   const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
//   for (const k of keys) {
//     const va = (a[k] || []).slice().sort();
//     const vb = (b[k] || []).slice().sort();
//     if (va.length !== vb.length) return false;
//     for (let i = 0; i < va.length; i++) if (va[i] !== vb[i]) return false;
//   }
//   return true;
// };

// // Properly typed Medicine Card Cell Component for virtualization
// interface CellProps {
//   columnIndex: number;
//   rowIndex: number;
//   style: React.CSSProperties;
//   data: {
//     medicines: any[];
//     columnCount: number;
//   };
// }

// const MedicineCardCell = ({ columnIndex, rowIndex, style, data }: CellProps) => {
//   const { medicines, columnCount } = data;
//   const index = rowIndex * columnCount + columnIndex;
  
//   if (index >= medicines.length) return null;

//   const medicine = medicines[index];
//   const mrp = parseFloat(medicine.mrp ?? '0');
//   const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
//   const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

//   return (
//     <div style={style} className="p-1">
//       <MedicineCard
//         product={{
//           id: medicine.id,
//           name: medicine.product_name,
//           description: medicine.packaging_size ?? '',
//           price: `₹${salePrice.toFixed(2)}`,
//           mrp: mrp ? `₹${mrp.toFixed(2)}` : undefined,
//           discount: discount > 0 ? `${discount}% OFF` : undefined,
//           rating: 4,
//           reviewCount: 0,
//           imageSrc: medicine.images?.[0] ?? '/placeholder.jpg',
//           imageAlt: medicine.product_name,
//           in_stock: medicine.in_stock,
//           href: '#',
//         }}
//       />
//     </div>
//   );
// };

// const Medicines = () => {
//   const dispatch = useAppDispatch();
//   const router = useRouter();
//   const searchParamsHook = useSearchParams();

//   const { items: medicines, loading, error, total } = useAppSelector((s) => s.medicines);
//   const { items: categories, loading: categoriesLoading } = useAppSelector((s) => s.categories);

//   // page state
//   const [page, setPage] = useState(0);
//   const hasMore = medicines.length < total;

//   // filters & UI state
//   const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
//   const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

//   // sort & misc
//   const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);
//   const [initializing, setInitializing] = useState(true); // while we parse URL & categories
//   const [showScroll, setShowScroll] = useState(false);

//   // virtualization state
//   const [gridDimensions, setGridDimensions] = useState({ width: 0, height: 800 });
//   const gridContainerRef = useRef<HTMLDivElement>(null);

//   // refs to avoid loops
//   const lastAppliedFromUrlRef = useRef<string | null>(null);
//   const ignoreNextSearchParamsEffect = useRef(false);

//   // Keep URLSearchParams as a stable object
//   const searchParams = typeof window !== 'undefined' ? new URLSearchParams(searchParamsHook?.toString() ?? '') : new URLSearchParams();

//   // Update grid dimensions on resize and mount
//   useEffect(() => {
//     const updateDimensions = () => {
//       if (gridContainerRef.current) {
//         const width = gridContainerRef.current.clientWidth;
//         setGridDimensions(prev => ({ ...prev, width }));
//       }
//     };

//     updateDimensions();
//     window.addEventListener('resize', updateDimensions);
//     return () => window.removeEventListener('resize', updateDimensions);
//   }, []);

//   // ----------------- Fetch categories on mount -----------------
//   useEffect(() => {
//     if (categories.length === 0 && !categoriesLoading) {
//       dispatch(fetchCategories());
//     }
//   }, [categories.length, categoriesLoading, dispatch]);

//   // ----------------- INITIALIZE from URL -----------------
//   // This effect runs when either the search params or categories change.
//   // It waits for categories to be available if subCategoryIds are present because we may need to map parent categories.
//   useEffect(() => {
//     // parse from search params
//     const urlFilters = parseFiltersFromSearchParams(searchParams);
//     const urlKey = JSON.stringify(urlFilters);

//     // If we've already initialized from the same URL, skip
//     if (lastAppliedFromUrlRef.current === urlKey && !initializing) {
//       return;
//     }

//     // If subCategory present but categories not loaded yet -> wait
//     if (urlFilters['subCategory'] && urlFilters['subCategory'].length > 0 && categories.length === 0) {
//       // wait for categories to load
//       return;
//     }

//     // If subCategory present and category missing, map parents
//     if ((urlFilters['subCategory']?.length ?? 0) > 0 && !urlFilters['category'] && categories.length > 0) {
//       const parentCategories = new Set<string>();
//       urlFilters['subCategory']!.forEach((subId) => {
//         const parent = categories.find((c) => c.subcategories?.some((s) => s.id === subId));
//         if (parent) parentCategories.add(parent.id);
//       });
//       if (parentCategories.size > 0) {
//         urlFilters['category'] = Array.from(parentCategories);
//       }
//     }

//     // mark initialization in progress
//     setInitializing(true);

//     // clear existing medicines to avoid showing stale data
//     dispatch(clearMedicines());

//     // set filters in state
//     setAppliedFilters(urlFilters);
//     // also set temp filters so filter UI shows same
//     setTempFilters(urlFilters);

//     // fetch with those filters
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         ...buildFilterParams(urlFilters, selectedSort),
//       })
//     );

//     // update refs
//     lastAppliedFromUrlRef.current = urlKey;
//     // prevent immediate effect loops
//     ignoreNextSearchParamsEffect.current = true;

//     // done initializing
//     setInitializing(false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [searchParamsHook?.toString(), categories.length, dispatch]); // using the hook string avoids URLSearchParams identity issues

//   // ----------------- FETCH when appliedFilters or sort change (user action) -----------------
//   // This effect runs when user changes filters or sort (and not during the initial URL processing).
//   useEffect(() => {
//     if (initializing) return;

//     // fetch medicines according to current appliedFilters & sort
//     setPage(0);
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         ...buildFilterParams(appliedFilters, selectedSort),
//       })
//     );

//     // Update the URL to reflect current filters (shallow replace)
//     // Build query string from appliedFilters
//     const params = new URLSearchParams();
//     if (appliedFilters['category'] && appliedFilters['category'].length > 0) {
//       params.set('categoryIds', appliedFilters['category'].join(','));
//     }
//     if (appliedFilters['subCategory'] && appliedFilters['subCategory'].length > 0) {
//       params.set('subCategoryIds', appliedFilters['subCategory'].join(','));
//     }
//     if (appliedFilters['brand'] && appliedFilters['brand'].length > 0) {
//       params.set('brand', appliedFilters['brand'].join(','));
//     }
//     // add sort if needed (optional)
//     if (selectedSort?.column) {
//       params.set('column', selectedSort.column);
//       params.set('order_by', selectedSort.order);
//     }

//     // Prevent rewriting the same URL repeatedly
//     const newSearch = params.toString();
//     if (newSearch !== (searchParamsHook?.toString() ?? '')) {
//       // shallow replace to avoid full navigation
//       router.replace(`/medicines${newSearch ? `?${newSearch}` : ''}`, { scroll: false });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [appliedFilters, selectedSort, initializing, dispatch]);

//   // ----------------- Load More -----------------
//   const handleLoadMore = () => {
//     const next = page + 1;
//     setPage(next);
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: next * LIMIT,
//         ...buildFilterParams(appliedFilters, selectedSort),
//       })
//     );
//   };

//   // ----------------- Sort handler -----------------
//   const handleSortChange = (s: SortOption) => setSelectedSort(s);

//   // ----------------- Filter apply / remove helpers -----------------
//   const applyFilters = (filters: AppliedFilters) => {
//     // When user applies from the Filter UI
//     if (isFiltersEqual(filters, appliedFilters)) return;
//     setAppliedFilters(filters);
//     setTempFilters(filters);
//   };

//   const removeFilter = (sectionId: string, value: string) => {
//     setAppliedFilters((prev) => {
//       const updated = { ...prev };
//       updated[sectionId] = updated[sectionId]?.filter((v) => v !== value) || [];
//       if (updated[sectionId].length === 0) delete updated[sectionId];
//       return updated;
//     });
//   };

//   const clearAll = () => setAppliedFilters({});

//   // ----------------- Scroll-to-top -----------------
//   useEffect(() => {
//     const onScroll = () => setShowScroll(window.scrollY > 300);
//     window.addEventListener('scroll', onScroll);
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   // Calculate grid configuration for virtualization
//   const getGridConfig = () => {
//     const containerWidth = gridDimensions.width;
    
//     // Determine column count based on container width (matching your original breakpoints)
//     let columnCount = 2; // default for mobile
//     if (containerWidth >= 640) columnCount = 3; // sm
//     if (containerWidth >= 1024) columnCount = 4; // lg
    
//     const columnWidth = containerWidth / columnCount;
//     const rowHeight = 320; // Approximate height of MedicineCard with padding
//     const rowCount = Math.ceil(medicines.length / columnCount);
    
//     return { columnCount, columnWidth, rowCount, rowHeight };
//   };

//   const { columnCount, columnWidth, rowCount, rowHeight } = getGridConfig();

//   // ----------------- Loading skeleton while initializing -----------------
//   if (initializing || categoriesLoading) {
//     return (
//       <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto">
//         <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
//           <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
//             <div className="space-y-4">
//               {[...Array(4)].map((_, i) => (
//                 <div key={i}>
//                   <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
//                   <div className="space-y-2">
//                     {[...Array(3)].map((_, j) => (
//                       <div key={j} className="h-4 bg-gray-200 rounded animate-pulse"></div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </aside>
//           <main className="flex-1 flex flex-col">
//             <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer key={i} className="p-2" elements={[
//                   { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
//                   { width: 'w-3/4', height: 'h-4' },
//                   { width: 'w-1/2', height: 'h-4' },
//                 ]} />
//               ))}
//             </div>
//           </main>
//         </div>
//       </div>
//     );
//   }

//   // ----------------- render chips -----------------
//   const renderChips = () => {
//     const chips: { section: string; value: string; label: string }[] = [];
//     Object.entries(appliedFilters).forEach(([sectionId, values]) => {
//       const section = filterSections.find((f) => f.id === sectionId);
//       if (!section) return;
//       values.forEach((val: string) => {
//         const option = section.options.find((o) => o.value === val);
//         if (option) chips.push({ section: sectionId, value: option.value, label: option.label });
//       });
//     });
//     return chips;
//   };

//   const chips = renderChips();

//   // ----------------- JSX -----------------
//   return (
//     <div className="bg-white w-full px-4 sm:px-6 md:px-1 max-w-7xl mx-auto md:mt-4 ">
//       <div className="flex flex-col lg:flex-row lg:gap-x-8 relative">
//         <aside className="w-full lg:w-64 lg:sticky lg:top-36 h-fit">
//           {/* IMPORTANT: pass appliedFilters down so Filter can mark checkboxes accordingly */}
//           <Filter
//             appliedFilters={appliedFilters}
//             setAppliedFilters={applyFilters}
//             tempFilters={tempFilters}
//             setTempFilters={setTempFilters}
//             mobileFiltersOpen={mobileFiltersOpen}
//             setMobileFiltersOpen={setMobileFiltersOpen}
//           />
//         </aside>

//         <main className="flex-1 flex flex-col">
//           <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
//             {chips.length > 0 ? (
//               <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
//                 <div className="flex gap-2 items-center flex-wrap overflow-x-auto whitespace-nowrap scrollbar-hidden">
//                   {chips.map((chip) => (
//                     <span key={`${chip.section}-${chip.value}`} className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-full flex-shrink-0 border border-gray-200">
//                       {chip.label}
//                       <button onClick={() => removeFilter(chip.section, chip.value)} className="hover:bg-gray-200 rounded-full p-0.5 transition-colors">
//                         <XMarkIcon className="h-3 w-3" />
//                       </button>
//                     </span>
//                   ))}
//                 </div>
//                 <button onClick={clearAll} className="text-sm text-red-500 underline hover:text-red-700 flex-shrink-0 sm:ml-2">Clear All</button>
//               </div>
//             ) : <div className="flex-1" />}

//             <div className="flex-shrink-0 flex items-center justify-between gap-4">
//               <div className="text-sm text-gray-600 hidden sm:block whitespace-nowrap">{medicines.length} of {total}</div>
//               <div className="flex items-center gap-2">
//                 {loading && <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />}
//                 <SortingDropdown selectedSort={selectedSort} onSortChange={handleSortChange} />
//               </div>
//             </div>
//           </div>

//           <div className="text-sm text-gray-600 mb-4 sm:hidden">Showing {medicines.length} of {total} products</div>

//           {/* Virtualized Grid Container */}
//           <div ref={gridContainerRef} className="flex-1 min-h-[600px]">
//             {gridDimensions.width > 0 && medicines.length > 0 && (
//               <Grid
//                 columnCount={columnCount}
//                 columnWidth={columnWidth}
//                 height={gridDimensions.height}
//                 rowCount={rowCount}
//                 rowHeight={rowHeight}
//                 width={gridDimensions.width}
//                 itemData={{
//                   medicines,
//                   columnCount,
//                 }}
//                 className="scrollbar-hidden"
//               >
//                 {MedicineCardCell}
//               </Grid>
//             )}
//             {medicines.length === 0 && !loading && (
//               <div className="text-center py-12 text-gray-500">
//                 No medicines found matching your filters.
//               </div>
//             )}
//           </div>

//           {/* Loading shimmers */}
//           {loading && (
//             <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 mt-4">
//               {Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer key={i} className="p-2" elements={[
//                   { width: 'w-full', height: 'h-40', rounded: 'rounded-lg' },
//                   { width: 'w-3/4', height: 'h-4' },
//                   { width: 'w-1/2', height: 'h-4' },
//                 ]} />
//               ))}
//             </div>
//           )}

//           {hasMore && !loading && (
//             <div className="flex justify-center mt-6 mb-12">
//               <button onClick={handleLoadMore} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition" disabled={loading}>Load More</button>
//             </div>
//           )}

//           {error && <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>}
//         </main>
//       </div>

//       {showScroll && (
//         <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="Move To Top" className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50" aria-label="Scroll to top">
//           <ArrowUpIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Medicines;