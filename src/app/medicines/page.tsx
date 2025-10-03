"use client";
import { useEffect, useRef, useCallback } from "react";
import Filter from "@/components/shared/filter/Filter";
import MedicineCard from "@/components/shared/card/MedicineCard";
import Shimmer from "@/components/shared/shimmer/Shimmer";
import { fetchMedicines } from "@/features/medicines/medicinesThunks";
import { useAppDispatch, useAppSelector } from "@/store/hooks"; 
import { useSearchParams } from "next/navigation"; // 👈 correct hook

const LIMIT = 12;

const Medicines = () => {
  const searchParams = useSearchParams();
  const categoryIds = searchParams.get('categoryIds'); // 👈 get value

  const dispatch = useAppDispatch();
  const { items: medicines, loading, error, total, offset } = useAppSelector(
    (state) => state.medicines
  );

  const hasMore = offset < total;
  const observerRef = useRef<IntersectionObserver | null>(null);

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
    [loading, hasMore, dispatch, offset, categoryIds]
  );

  // Initial load
  useEffect(() => {
    if (categoryIds) {
      dispatch(fetchMedicines({ limit: LIMIT, offset: 0, categoryIds }));
    }
  }, [dispatch, categoryIds]);

  return (
    <div className="bg-white w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:gap-x-8">
        {/* Filter Section */}
        <aside className="w-full lg:w-55 mb-6 lg:mb-0">
          <Filter />
        </aside>

        {/* Medicines Grid */}
        <main className="flex-1">
          <h2 className="sr-only">Medicines</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {medicines.map((medicine, idx) => {
              const isLast = idx === medicines.length - 1;
              const card = (
                <MedicineCard
                  key={medicine.id}
                  product={{
                    id: idx,
                    name: medicine.product_name,
                    description: medicine.packaging_size ?? "",
                    price: `₹${medicine.sale_price ?? medicine.mrp ?? 0}`,
                    rating: 4,
                    reviewCount: 0,
                    imageSrc: "/placeholder.jpg",
                    imageAlt: medicine.product_name,
                    href: "#",
                  }}
                />
              );
              return isLast ? <div ref={lastMedicineRef} key={medicine.id}>{card}</div> : card;
            })}

            {/* Shimmer Loader */}
            {loading &&
              Array.from({ length: 8 }).map((_, i) => (
                <Shimmer
                  key={i}
                  className="p-2"
                  elements={[
                    { width: "w-full", height: "h-40", rounded: "rounded-lg" },
                    { width: "w-3/4", height: "h-4" },
                    { width: "w-1/2", height: "h-4" },
                  ]}
                />
              ))}
          </div>

          {/* Error State */}
          {error && (
            <div className="text-red-500 mt-4 text-center">
              Failed to load medicines: {error}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Medicines;
