'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import MedicineCard from '@/components/shared/card/MedicineCard';
import Shimmer from '@/components/shared/shimmer/Shimmer';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const term = searchParams.get('term') || '';
  const dispatch = useAppDispatch();
  const { items: medicines, loading } = useAppSelector((s) => s.medicines);

  useEffect(() => {
    if (term.trim()) {
      dispatch(fetchMedicines({ search_term: term, limit: 20, offset: 0 }));
    }
  }, [term]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 text-gray-800">
        Search results for <span className="text-primary">"{term}"</span>
      </h1>

      {loading && medicines.length === 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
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
      ) : medicines.length > 0 ? (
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
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">No results found.</p>
      )}
    </section>
  );
}
