// 'use client';

// import { useEffect, useRef, useCallback, useState } from "react";
// import Filter, { filters as allFilters, AppliedFilters } from "@/components/shared/filter/Filter";
// import MedicineCard from "@/components/shared/card/MedicineCard";
// import Shimmer from "@/components/shared/shimmer/Shimmer";
// import { fetchMedicines } from "@/features/medicines/medicinesThunks";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { useSearchParams } from "next/navigation";
// import { XMarkIcon } from "@heroicons/react/24/outline";

// const LIMIT = 12;

// const Medicines = () => {
//   const searchParams = useSearchParams();
//   const categoryIds = searchParams.get('categoryIds');

//   const dispatch = useAppDispatch();
//   const { items: medicines, loading, error, total, offset } = useAppSelector(
//     (state) => state.medicines
//   );

//   const hasMore = offset < total;
//   const observerRef = useRef<IntersectionObserver | null>(null);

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
//     const categoryFilter = appliedFilters['category'] ? Array.from(appliedFilters['category']).join(',') : undefined;
//     dispatch(fetchMedicines({ limit: LIMIT, offset: 0, categoryIds: categoryFilter }));
//   }, [appliedFilters, dispatch]);

//   // ----------------- Chips -----------------
//   const renderChips = () => {
//     const chips: { section: string; value: string; label: string }[] = [];
//     Object.entries(appliedFilters).forEach(([sectionId, values]) => {
//       const section = allFilters.find(f => f.id === sectionId);
//       if (!section) return;
//       values.forEach(val => {
//         const option = section.options.find(o => o.value === val);
//         if (option) chips.push({ section: sectionId, value: option.value, label: option.label });
//       });
//     });
//     return chips;
//   };
//   const chips = renderChips();

//   const removeFilter = (sectionId: string, value: string) => {
//     setAppliedFilters(prev => {
//       const updated = { ...prev };
//       updated[sectionId]?.delete(value);
//       if (updated[sectionId]?.size === 0) delete updated[sectionId];
//       return updated;
//     });
//   };

//   const clearAll = () => setAppliedFilters({});

//   // ----------------- JSX -----------------
//   return (
//     <div className="bg-white w-full sm:px-6 md:px-1">
//       <div className="mx-auto   flex flex-col lg:flex-row lg:gap-x-8">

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
//   <div className="flex gap-2 mb-4 items-center overflow-x-auto whitespace-nowrap scrollbar-hidden md:mt-2">
//     {chips.map(chip => (
//       <span
//         key={`${chip.section}-${chip.value}`}
//         className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex-shrink-0"
//       >
//         {chip.label}
//         <button onClick={() => removeFilter(chip.section, chip.value)}>
//           <XMarkIcon className="h-3 w-3" />
//         </button>
//       </span>
//     ))}
//     <button
//       onClick={clearAll}
//       className="text-sm text-red-500 underline ml-2 flex-shrink-0 hover:text-red-700"
//     >
//       Clear All
//     </button>
//   </div>
// )}

//           {/* Product Grid */}
//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
//             {medicines.map((medicine, idx) => {
//               const isLast = idx === medicines.length - 1;
//               const card = (
//                 <MedicineCard
//                   key={medicine.id}
//                   product={{
//                     id: idx,
//                     name: medicine.product_name,
//                     description: medicine.packaging_size ?? "",
//                     price: `₹${medicine.sale_price ?? medicine.mrp ?? 0}`,
//                     rating: 4,
//                     reviewCount: 0,
//                     imageSrc: "/placeholder.jpg",
//                     imageAlt: medicine.product_name,
//                     href: "#",
//                   }}
//                 />
//               );
//               return isLast ? <div ref={lastMedicineRef} key={medicine.id}>{card}</div> : card;
//             })}

//             {loading &&
//               Array.from({ length: 8 }).map((_, i) => (
//                 <Shimmer
//                   key={i}
//                   className="p-2"
//                   elements={[
//                     { width: "w-full", height: "h-40", rounded: "rounded-lg" },
//                     { width: "w-3/4", height: "h-4" },
//                     { width: "w-1/2", height: "h-4" },
//                   ]}
//                 />
//               ))}
//           </div>

//           {error && (
//             <div className="text-red-500 mt-4 text-center">
//               Failed to load medicines: {error}
//             </div>
//           )}

//         </main>
//       </div>
//     </div>
//   );
// };

// export default Medicines;

'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import Filter, { filterSections, AppliedFilters } from '@/components/shared/filter/Filter';
import MedicineCard from '@/components/shared/card/MedicineCard';
import Shimmer from '@/components/shared/shimmer/Shimmer';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Package } from 'lucide-react';
import { AiOutlineProduct } from "react-icons/ai";

const LIMIT = 12;

const Medicines = () => {
  const dispatch = useAppDispatch();
  const {
    items: medicines,
    loading,
    error,
    total,
    offset,
  } = useAppSelector((state) => state.medicines);


  const hasMore = offset < total;
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Infinite Scroll Observer
  const lastMedicineRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          dispatch(fetchMedicines({ limit: LIMIT, offset }));
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, dispatch, offset]
  );

  // ----------------- Filters State -----------------
  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({});
  const [tempFilters, setTempFilters] = useState<AppliedFilters>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Fetch medicines when appliedFilters change
  useEffect(() => {
    const categoryFilter = appliedFilters['category']?.join(',') || undefined;
    const brandFilter = appliedFilters['brand']?.join(',') || undefined;
    const conditionFilter = appliedFilters['condition']?.join(',') || undefined;
    const formFilter = appliedFilters['form']?.join(',') || undefined;

    dispatch(
      fetchMedicines({
        limit: LIMIT,
        offset: 0,
        categoryIds: categoryFilter,
        brand: brandFilter,
        condition: conditionFilter,
        form: formFilter,
      })
    );
  }, [appliedFilters, dispatch]);

  // ----------------- Chips -----------------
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

  if (total === 0)
    return (
      <div className="flex justify-center items-center p-10 lg:ml-20 lg:mt-10 ">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <AiOutlineProduct className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Product found</h3>
          <p className="text-gray-600">We couldn't find the product you're looking for.</p>
        </div>
      </div>
    );

  // ----------------- JSX -----------------
  return (
    <div className="bg-white w-full sm:px-6 md:px-1">
      <div className="mx-auto flex flex-col lg:flex-row lg:gap-x-8">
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
          {/* Chips */}
          {chips.length > 0 && (
            <div className="flex gap-2 mb-4 items-center overflow-x-auto whitespace-nowrap scrollbar-hidden md:mt-2">
              {chips.map((chip) => (
                <span
                  key={`${chip.section}-${chip.value}`}
                  className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex-shrink-0"
                >
                  {chip.label}
                  <button onClick={() => removeFilter(chip.section, chip.value)}>
                    <XMarkIcon className="h-3 w-3" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearAll}
                className="text-sm text-red-500 underline ml-2 flex-shrink-0 hover:text-red-700"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {medicines.map((medicine, idx) => {
              const isLast = idx === medicines.length - 1;

              // Parse numbers safely
              const mrp = parseFloat(medicine.mrp ?? '0');
              const salePrice = parseFloat(medicine.sale_price ?? medicine.mrp ?? '0');
              const discount = mrp ? Math.round(((mrp - salePrice) / mrp) * 100) : 0;

              const card = (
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
                    href: '#',
                  }}
                />
              );

              return isLast ? (
                <div ref={lastMedicineRef} key={medicine.id}>
                  {card}
                </div>
              ) : (
                card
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

          {error && (
            <div className="text-red-500 mt-4 text-center">Failed to load medicines: {error}</div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Medicines;
