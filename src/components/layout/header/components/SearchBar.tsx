'use client';

import { useEffect, useState, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import { clearMedicines } from '@/features/medicines/medicinesSlice';
import debounce from '@/utility/debounce';
import { FaCross } from 'react-icons/fa';
import { IoMdClose } from "react-icons/io";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.medicines);

  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search
  const handleSearch = debounce((term: string) => {
    if (term.trim().length > 1) {
      dispatch(fetchMedicines({ search_term: term, limit: 8, offset: 0 }));
      setShowDropdown(true);
    } else {
      dispatch(clearMedicines());
      setShowDropdown(false);
    }
  }, 400);

  useEffect(() => {
    handleSearch(query);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const crossHandler = () => {
    setQuery('');                // Clear input
    setShowDropdown(false);      // Hide dropdown
    dispatch(clearMedicines());  // Clear search results
  };


  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      {/* 🔍 Search input */}
      <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500">
        <FiSearch className="text-gray-600 text-xl" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowDropdown(true)}
          type="text"
          placeholder="Search for medicines, creams, syrups..."
          className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
          aria-label="Search for medicines"
        />
        {query && (
          <IoMdClose
            className="text-gray-600 text-xl cursor-pointer"
            onClick={crossHandler}
          />
        )}
      </div>


      {/* 🔽 Dropdown results */}
      {showDropdown && (
        <div
          role="listbox"
          className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-lg border border-gray-100 z-50 max-h-96 overflow-y-auto"
        >
          {/* Loading */}
          {loading && <p className="text-center py-3 text-gray-500 text-sm">Searching...</p>}

          {/* Empty state */}
          {!loading && items.length === 0 && query && (
            <p className="text-center py-3 text-gray-500 text-sm">No results found</p>
          )}

          {/* Results */}
          {items.map((med) => {
            const discount =
              med.mrp && med.sale_price
                ? Math.round(
                  ((parseFloat(med.mrp) - parseFloat(med.sale_price)) / parseFloat(med.mrp)) * 100
                )
                : 0;

            return (
              <Link
                href={`/medicines/${med.id}`}
                key={med.id}
                onClick={() => setShowDropdown(false)}
                role="option"
                className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                {/* Left section */}
                <div className="flex items-start gap-3">
                  <div className="relative w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                    <Image
                      src={
                        med.images?.[0] && med.images[0].startsWith('http')
                          ? med.images[0]
                          : '/medicines/placeholder.jpg'
                      }
                      alt={med.product_name}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                      onError={(e) =>
                        ((e.target as HTMLImageElement).src = '/medicines/placeholder.jpg')
                      }
                    />
                  </div>

                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 text-sm line-clamp-1">
                      {med.product_name}
                    </span>
                    <span className="text-xs text-gray-500">{med.packaging_size}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm font-semibold text-gray-800">
                        ₹{parseFloat(med.sale_price).toFixed(2)}
                      </span>
                      {med.mrp && med.mrp !== med.sale_price && (
                        <>
                          <span className="text-xs line-through text-gray-400">
                            ₹{parseFloat(med.mrp).toFixed(2)}
                          </span>
                          <span className="text-xs text-green-600 font-semibold">
                            {discount}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right section */}
                <div className="hidden sm:flex flex-col items-end text-xs">
                  <span
                    className={`${med.in_stock ? 'text-green-600 font-medium' : 'text-red-500 font-medium'
                      }`}
                  >
                    {med.in_stock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  {med.prescription_required && (
                    <span className="text-[10px] mt-1 text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                      Rx Required
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
