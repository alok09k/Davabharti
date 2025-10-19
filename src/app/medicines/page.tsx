//--------------------befor load more---------------------------

// 'use client';

// import { useEffect, useRef, useCallback, useState } from 'react';
// import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
// import MedicineCard from '@/components/shared/card/MedicineCard';
// import Shimmer from '@/components/shared/shimmer/Shimmer';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { XMarkIcon } from '@heroicons/react/24/outline';
// import { Package } from 'lucide-react';
// import { AiOutlineProduct } from "react-icons/ai";

// const LIMIT = 12;

// const Medicines = () => {
//   const dispatch = useAppDispatch();
//   const {
//     items: medicines,
//     loading,
//     error,
//     total,
//     offset,
//   } = useAppSelector((state) => state.medicines);


//   const hasMore = offset < total;
//   const observerRef = useRef<IntersectionObserver | null>(null);

//   // Infinite Scroll Observer
//   const lastMedicineRef = useCallback(
//     (node: HTMLDivElement | null) => {
//       if (loading) return;
//       if (observerRef.current) observerRef.current.disconnect();

//       observerRef.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           dispatch(fetchMedicines({ limit: LIMIT, offset }));
//         }
//       });

//       if (node) observerRef.current.observe(node);
//     },
//     [loading, hasMore, dispatch, offset]
//   );

//   // ----------------- Filters State -----------------
//   const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
//   const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

//   // Fetch medicines when appliedFilters change
//   useEffect(() => {
//     const categoryFilter = appliedFilters['category']?.join(',') || undefined;
//     const brandFilter = appliedFilters['brand']?.join(',') || undefined;
//     const conditionFilter = appliedFilters['condition']?.join(',') || undefined;
//     const formFilter = appliedFilters['form']?.join(',') || undefined;

//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         categoryIds: categoryFilter,
//         brand: brandFilter,
//         condition: conditionFilter,
//         form: formFilter,
//       })
//     );
//   }, [appliedFilters, dispatch]);

//   // ----------------- Chips -----------------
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
//     <div className="bg-white w-full sm:px-6 md:px-1">
//       <div className="mx-auto flex flex-col lg:flex-row lg:gap-x-8">
//         {/* Sidebar Filter */}
//         <aside className="w-full lg:w-56 mb-4 lg:mb-0">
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
//           {/* Chips */}
//           {chips.length > 0 && (
//             <div className="flex gap-2 mb-4 items-center overflow-x-auto whitespace-nowrap scrollbar-hidden md:mt-2">
//               {chips.map((chip) => (
//                 <span
//                   key={`${chip.section}-${chip.value}`}
//                   className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex-shrink-0"
//                 >
//                   {chip.label}
//                   <button onClick={() => removeFilter(chip.section, chip.value)}>
//                     <XMarkIcon className="h-3 w-3" />
//                   </button>
//                 </span>
//               ))}
//               <button
//                 onClick={clearAll}
//                 className="text-sm text-red-500 underline ml-2 flex-shrink-0 hover:text-red-700"
//               >
//                 Clear All
//               </button>
//             </div>
//           )}

//           {/* Product Grid */}
//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//             {medicines.map((medicine, idx) => {
//               const isLast = idx === medicines.length - 1;

//               // Parse numbers safely
//               const mrp = parseFloat(medicine.mrp ?? '0');
//               const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
//               const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

//               const card = (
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
//                     href: '#',
//                   }}
//                 />
//               );

//               return isLast ? (
//                 <div ref={lastMedicineRef} key={medicine.id}>
//                   {card}
//                 </div>
//               ) : (
//                 card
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

//           {error && (
//             <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Medicines;




//----------------------------------after load-more-----------------------

// 'use client';

// import { useEffect, useState } from 'react';
// import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
// import MedicineCard from '@/components/shared/card/MedicineCard';
// import Shimmer from '@/components/shared/shimmer/Shimmer';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { XMarkIcon } from '@heroicons/react/24/outline';
// import { ArrowUpIcon } from '@heroicons/react/24/solid';

// const LIMIT = 36;

// const Medicines = () => {
//   const dispatch = useAppDispatch();
//   const { items: medicines, loading, error, total } = useAppSelector(
//     (state) => state.medicines
//   );

//   // ----------------- Pagination -----------------
//   const [page, setPage] = useState(0);
//   const hasMore = medicines.length < total;

//   // ----------------- Filters State -----------------
//   const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
//   const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

//   // ----------------- Scroll Button State -----------------
//   const [showScroll, setShowScroll] = useState(false);

//   // ----------------- Helper: Extract Filters -----------------
//   const getFilterParams = () => ({
//     categoryIds: appliedFilters['category']?.join(',') || undefined,
//     brand: appliedFilters['brand']?.join(',') || undefined,
//     condition: appliedFilters['condition']?.join(',') || undefined,
//     form: appliedFilters['form']?.join(',') || undefined,
//   });

//   // ----------------- Fetch Medicines (On Filter Change) -----------------
//   useEffect(() => {
//     setPage(0); // reset page when filters change
//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: 0,
//         ...getFilterParams(),
//       })
//     );
//   }, [appliedFilters, dispatch]);

//   // ----------------- Load More Handler -----------------
//   const handleLoadMore = () => {
//     const nextPage = page + 1;
//     setPage(nextPage);

//     dispatch(
//       fetchMedicines({
//         limit: LIMIT,
//         offset: nextPage, // ✅ use incremented page number
//         ...getFilterParams(),
//       })
//     );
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
//     <div className="bg-white w-full sm:px-6 md:px-1 relative">
//       <div className="mx-auto flex flex-col lg:flex-row lg:gap-x-8">
//         {/* Sidebar Filter */}
//         <aside className="w-full lg:w-56 mb-4 lg:mb-0">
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
//           {/* Chips */}
//           {chips.length > 0 && (
//             <div className="flex gap-2 mb-4 items-center overflow-x-auto whitespace-nowrap scrollbar-hidden md:mt-2">
//               {chips.map((chip) => (
//                 <span
//                   key={`${chip.section}-${chip.value}`}
//                   className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex-shrink-0"
//                 >
//                   {chip.label}
//                   <button onClick={() => removeFilter(chip.section, chip.value)}>
//                     <XMarkIcon className="h-3 w-3" />
//                   </button>
//                 </span>
//               ))}
//               <button
//                 onClick={clearAll}
//                 className="text-sm text-red-500 underline ml-2 flex-shrink-0 hover:text-red-700"
//               >
//                 Clear All
//               </button>
//             </div>
//           )}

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
//                 className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
//               >
//                 Load More
//               </button>
//             </div>
//           )}

//           {/* Error */}
//           {error && (
//             <div className="text-red-500 mt-4 text-center">
//               Failed to load medicines: {error}
//             </div>
//           )}
//         </main>
//       </div>

//       {/* Scroll-to-Top Button */}
//       {showScroll && (
//         <button
//           onClick={scrollToTop}
//           title='Move To Top'
//           className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all"
//           aria-label="Scroll to top"
//         >
//           <ArrowUpIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Medicines;


'use client';

import { useEffect, useState } from 'react';
import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
import SortingDropdown, { SortOption, sortOptions } from '@/components/shared/sorting/SortingDropdown';
import MedicineCard from '@/components/shared/card/MedicineCard';
import Shimmer from '@/components/shared/shimmer/Shimmer';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { ArrowUpIcon } from '@heroicons/react/24/solid';

const LIMIT = 20;

const Medicines = () => {
  const dispatch = useAppDispatch();
  const { items: medicines, loading, error, total } = useAppSelector(
    (state) => state.medicines
  );

  // ----------------- Pagination -----------------
  const [page, setPage] = useState(0);
  const hasMore = medicines.length < total;

  // ----------------- Filters State -----------------
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
  const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // ----------------- Sorting State -----------------
  const [selectedSort, setSelectedSort] = useState<SortOption>(sortOptions[0]);

  // ----------------- Scroll Button State -----------------
  const [showScroll, setShowScroll] = useState(false);

  // ----------------- Helper: Extract Filters -----------------
  const getFilterParams = () => ({
    categoryIds: appliedFilters['category']?.join(',') || undefined,
    brand: appliedFilters['brand']?.join(',') || undefined,
    condition: appliedFilters['condition']?.join(',') || undefined,
    form: appliedFilters['form']?.join(',') || undefined,
    // Add sorting parameters
    column: selectedSort.column || undefined,
    order_by: selectedSort.column ? selectedSort.order : undefined,
  });

  // ----------------- Fetch Medicines (On Filter or Sort Change) -----------------
  useEffect(() => {
    setPage(0); // reset page when filters or sort change
    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: 0,
        ...getFilterParams(),
      })
    );
  }, [appliedFilters, selectedSort, dispatch]); // Added selectedSort to dependencies

  // ----------------- Load More Handler -----------------
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);

    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: nextPage , 
        ...getFilterParams(),
      })
    );
  };

  // ----------------- Handle Sort Change -----------------
  const handleSortChange = (sortOption: SortOption) => {
    setSelectedSort(sortOption);
  };

  // ----------------- Scroll-to-Top -----------------
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ----------------- Error Handling -----------------
  useEffect(() => {
    if (error) {
      console.error('Failed to load medicines:', error);
      // You can add a toast notification here
      // toast.error(`Failed to load medicines: ${error}`);
    }
  }, [error]);

  // ----------------- Filter Chips -----------------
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

  const removeFilter = (sectionId: string, value: string) => {
    setAppliedFilters((prev) => {
      const updated = { ...prev };
      updated[sectionId] = updated[sectionId]?.filter((v) => v !== value) || [];
      if (updated[sectionId].length === 0) delete updated[sectionId];
      return updated;
    });
  };

  const clearAll = () => setAppliedFilters({});

  // ----------------- JSX -----------------
  return (
    <div className="bg-white w-full sm:px-6 md:px-1 relative max-w-7xl mx-auto">
      <div className="mx-auto flex flex-col lg:flex-row lg:gap-x-8 px-4 sm:px-6 lg:px-8">
        {/* Sidebar Filter */}
        <aside className="w-full lg:w-56 mb-4 lg:mb-0">
          <Filter
            appliedFilters={appliedFilters}
            setAppliedFilters={setAppliedFilters}
            tempFilters={tempFilters}
            setTempFilters={setTempFilters}
            mobileFiltersOpen={mobileFiltersOpen}
            setMobileFiltersOpen={setMobileFiltersOpen}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {/* Header with Sorting and Chips */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            {/* Chips - Left side */}
            {chips.length > 0 ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
                <div className="flex gap-2 items-center flex-wrap overflow-x-auto whitespace-nowrap scrollbar-hidden">
                  {chips.map((chip) => (
                    <span
                      key={`${chip.section}-${chip.value}`}
                      className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-3 py-1.5 rounded-full flex-shrink-0 border border-gray-200"
                    >
                      {chip.label}
                      <button 
                        onClick={() => removeFilter(chip.section, chip.value)}
                        className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                      >
                        <XMarkIcon className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <button
                  onClick={clearAll}
                  className="text-sm text-red-500 underline hover:text-red-700 flex-shrink-0 sm:ml-2"
                >
                  Clear All
                </button>
              </div>
            ) : (
              <div className="flex-1" /> 
            )}

            {/* Sorting Dropdown - Right side */}
            <div className="flex-shrink-0 flex items-center justify-between gap-4">
              {/* Results Count - Show on desktop */}
              <div className="text-sm text-gray-600 hidden sm:block whitespace-nowrap">
                {medicines.length} of {total}
              </div>
              <div className="flex items-center gap-2">
                {loading && (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
                )}
                <SortingDropdown 
                  selectedSort={selectedSort} 
                  onSortChange={handleSortChange}
                />
              </div>
            </div>
          </div>

          {/* Results Count for mobile */}
          <div className="text-sm text-gray-600 mb-4 sm:hidden">
            Showing {medicines.length} of {total} products
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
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
                    imageSrc: medicine.images?.[0] ?? '/placeholder.jpg',
                    imageAlt: medicine.product_name,
                    in_stock: medicine.in_stock,
                    href: '#',
                  }}
                />
              );
            })}

            {loading &&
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
              ))}
          </div>

          {/* Load More Button */}
          {hasMore && !loading && (
            <div className="flex justify-center mt-6 mb-12">
              <button
                onClick={handleLoadMore}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                Load More
              </button>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-red-500 mt-4 text-center">
              Failed to load medicines: {error}
            </div>
          )}
        </main>
      </div>

      {/* Scroll-to-Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          title='Move To Top'
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
          aria-label="Scroll to top"
        >
          <ArrowUpIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default Medicines;