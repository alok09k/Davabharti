'use client';
import { useEffect, useState, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMedicines } from '@/features/medicines/medicinesThunks';
import { clearMedicines } from '@/features/medicines/medicinesSlice';
import debounce from '@/utility/debounce';

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((s) => s.medicines);

  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search
  const handleSearch = debounce((term: string) => {
    if (term.trim().length > 1) {
      dispatch(fetchMedicines({ search_term: term, limit: 5, offset: 0 }));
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

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 bg-gray-200 px-3 py-2 rounded-md">
        <FiSearch className="text-gray-600 text-xl" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowDropdown(true)}
          type="text"
          placeholder="Search for Medicine"
          className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
          aria-label="Search for medicines"
        />
      </div>

      {/* 🔽 Suggestions dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          className="absolute top-full mt-2 w-full bg-white shadow-lg rounded-md border border-gray-100 z-50 max-h-80 overflow-y-auto"
        >
          {loading && (
            <p className="text-center py-3 text-gray-500 text-sm">Searching...</p>
          )}

          {!loading && items.length === 0 && query && (
            <p className="text-center py-3 text-gray-500 text-sm">No results found</p>
          )}

          {items.map((med) => (
            <Link
              href={`/search?term=${encodeURIComponent(med.product_name)}`}
              key={med.id}
              className="flex justify-between items-center px-4 py-2 hover:bg-gray-50 focus:bg-gray-100"
              role="option"
              onClick={() => setShowDropdown(false)}
            >
              <div className="flex flex-col">
                <span className="font-medium text-gray-900 text-sm">
                  {med.product_name}
                </span>
                <span className="text-xs text-gray-500">₹{med.sale_price}</span>
              </div>
              <div className='hidden md:flex'>
                 <Image
                src={ '/medicines/placeholder.jpg'}
                alt={med.product_name}
                width={48}
                height={48}
                className="rounded-md object-contain bg-gray-100"
              />
              </div>
              <div className='md:hidden'>
                 <Image
                src={ '/medicines/placeholder.jpg'}
                alt={med.product_name}
                width={30}
                height={30}
                className="rounded-md object-contain bg-gray-100"
              />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
