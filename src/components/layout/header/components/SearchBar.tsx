// 'use client';

// import { useEffect, useState, useRef } from 'react';
// import { FiSearch } from 'react-icons/fi';
// import Image from 'next/image';
// import Link from 'next/link';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { fetchMedicines } from '@/features/medicines/medicinesThunks';
// import { clearMedicines } from '@/features/medicines/medicinesSlice';
// import debounce from '@/utility/debounce';
// import { FaCross } from 'react-icons/fa';
// import { IoMdClose } from "react-icons/io";
// import { useRouter } from 'next/navigation';

// export default function SearchBar() {
//   const dispatch = useAppDispatch();
//   const { items, loading } = useAppSelector((s) => s.medicines);

//   const router =useRouter()

//   const [query, setQuery] = useState('');
//   const [showDropdown, setShowDropdown] = useState(false);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Debounced search
//   const handleSearch = debounce((term: string) => {
//     if (term.trim().length > 1) {
//       dispatch(fetchMedicines({ search_term: term, limit: 8, offset: 0 }));
//       setShowDropdown(true);
//     } else {
//       dispatch(clearMedicines());
//       setShowDropdown(false);
//     }
//   }, 400);

//   useEffect(() => {
//     handleSearch(query);
//   }, [query]);

//   // Close dropdown on outside click
//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
//         setShowDropdown(false);
//       }
//     };
//     document.addEventListener('click', handleClickOutside);
//     return () => document.removeEventListener('click', handleClickOutside);
//   }, []);

//   const crossHandler = () => {
//     setQuery('');                // Clear input
//     setShowDropdown(false);      // Hide dropdown
//     dispatch(clearMedicines());  // Clear search results
//   };
// const handleSearchSubmit = () => {
//     if (query.trim().length > 0) {
//       router.push(`/search?term=${encodeURIComponent(query)}`);
//       setShowDropdown(false);
//     }
//   };

//   return (
//     <div ref={containerRef} className="relative w-full ">
//       {/* 🔍 Search input */}

//       <div className="w-full flex items-center">
//         <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500">
//           <FiSearch className="text-gray-600 text-xl" />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             onFocus={() => query && setShowDropdown(true)}
//             type="text"
//             placeholder="Search for medicines, creams, syrups..."
//             className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
//             aria-label="Search for medicines"
//           />


//           {query && (
//             <IoMdClose
//               className="text-gray-600 text-xl cursor-pointer"
//               onClick={crossHandler}
//             />
//           )}
//         </div>     

//                     <button onClick={ handleSearchSubmit} className="bg-primary p-3 rounded-md ml-2 cursor-pointer">
//                   <FiSearch className="text-white text-xl" />
//                 </button>
//         </div>



//       {/* 🔽 Dropdown results */}
//       {showDropdown && (
//         <div
//           role="listbox"
//           className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-lg border border-gray-100 z-50 max-h-96 overflow-y-auto"
//         >
//           {/* Loading */}
//           {loading && <p className="text-center py-3 text-gray-500 text-sm">Searching...</p>}

//           {/* Empty state */}
//           {!loading && items.length === 0 && query && (
//             <p className="text-center py-3 text-gray-500 text-sm">No results found</p>
//           )}

//           {/* Results */}
//           {items.map((med) => {
//             const discount =
//               med.mrp && med.sale_price
//                 ? Math.round(
//                   ((parseFloat(med.mrp) - parseFloat(med.sale_price)) / parseFloat(med.mrp)) * 100
//                 )
//                 : 0;

//             return (
//               <Link
//                 href={`/medicines/${med.id}`}
//                 key={med.id}
//                 onClick={() => setShowDropdown(false)}
//                 role="option"
//                 className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-gray-50 transition-colors"
//               >
//                 {/* Left section */}
//                 <div className="flex items-start gap-3">
//                   <div className="relative w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
//                     <Image
//                       src={
//                         med.images?.[0] && med.images[0].startsWith('http')
//                           ? med.images[0]
//                           : '/medicines/placeholder.jpg'
//                       }
//                       alt={med.product_name}
//                       fill
//                       sizes="48px"
//                       className="object-contain p-1"
//                       onError={(e) =>
//                         ((e.target as HTMLImageElement).src = '/medicines/placeholder.jpg')
//                       }
//                     />
//                   </div>

//                   <div className="flex flex-col">
//                     <span className="font-medium text-gray-900 text-sm line-clamp-1">
//                       {med.product_name}
//                     </span>
//                     <span className="text-xs text-gray-500">{med.packaging_size}</span>
//                     <div className="flex items-center gap-2 mt-0.5">
//                       <span className="text-sm font-semibold text-gray-800">
//                         ₹{parseFloat(med.sale_price).toFixed(2)}
//                       </span>
//                       {med.mrp && med.mrp !== med.sale_price && (
//                         <>
//                           <span className="text-xs line-through text-gray-400">
//                             ₹{parseFloat(med.mrp).toFixed(2)}
//                           </span>
//                           <span className="text-xs text-green-600 font-semibold">
//                             {discount}% OFF
//                           </span>
//                         </>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Right section */}
//                 <div className="hidden sm:flex flex-col items-end text-xs">
//                   <span
//                     className={`${med.in_stock ? 'text-green-600 font-medium' : 'text-red-500 font-medium'
//                       }`}
//                   >
//                     {med.in_stock ? 'In Stock' : 'Out of Stock'}
//                   </span>
//                   {med.prescription_required && (
//                     <span className="text-[10px] mt-1 text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
//                       Rx Required
//                     </span>
//                   )}
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }
'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { FiSearch } from 'react-icons/fi';
import { IoMdClose } from 'react-icons/io';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMedicines } from "@/features/medicines/medicinesThunks"
import { clearMedicines } from '@/features/medicines/medicinesSlice';

/* ---------------- Custom Debounce Hook ---------------- */
function useDebounce<T>(callback: (value: T) => void, delay: number) {
  const callbackRef = useRef(callback);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedCallback = useCallback((value: T) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      callbackRef.current(value);
    }, delay);
  }, [delay]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback;
}

/* ---------------- Virtual List Hook ---------------- */
function useVirtualList<T>({
  items,
  itemHeight,
  containerHeight,
  onLoadMore,
}: {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  onLoadMore?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleCount + 3, items.length); // overscan
  const visibleItems = Array.isArray(items) ? items.slice(startIndex, endIndex) : [];

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    setScrollTop(scrollTop);

    if (scrollTop + clientHeight >= scrollHeight - 80) {
      onLoadMore?.();
    }
  }, [onLoadMore]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { containerRef, visibleItems, totalHeight, offsetY: startIndex * itemHeight };
}

/* ---------------- Main SearchBar Component ---------------- */
export default function SearchBar() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { items, loading } = useAppSelector((s) => s.medicines);

  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [offset, setOffset] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const LIMIT = 8;
  const containerRef = useRef<HTMLDivElement>(null);

  // ---------------- Debounced Search ----------------
  const executeSearch = useCallback((term: string) => {
    setIsTyping(false); // User stopped typing
    if (term.trim().length > 1) {
      setOffset(0);
      setIsSearching(true);
      dispatch(fetchMedicines({ search_term: term, limit: LIMIT, offset: 0 }))
        .finally(() => setIsSearching(false));
      setShowDropdown(true);
    } else {
      dispatch(clearMedicines());
      setShowDropdown(false);
      setIsSearching(false);
    }
  }, [dispatch]);

  const debouncedSearch = useDebounce(executeSearch, 400);

  useEffect(() => {
    if (query.trim().length > 1) {
      setIsSearching(false); // Reset searching state
      setIsTyping(true); // User is typing
    } else {
      setIsTyping(false);
    }
    
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  // ---------------- Infinite Scroll ----------------
  const handleLoadMore = useCallback(() => {
    if (!loading && items.length >= LIMIT) {
      const nextOffset = offset + LIMIT;
      setOffset(nextOffset);
      dispatch(fetchMedicines({ search_term: query, limit: LIMIT, offset: nextOffset }));
    }
  }, [loading, offset, query, items.length]);

  // ---------------- Close Dropdown on Outside Click ----------------
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const resetSearch = () => {
    setQuery('');
    setShowDropdown(false);
    setIsSearching(false);
    setIsTyping(false);
    dispatch(clearMedicines());
  };

  const handleSearchSubmit = () => {
    if (query.trim()) {
      router.push(`/search?term=${encodeURIComponent(query)}`);
      resetSearch();
    }
  };

  // ---------------- Virtualized List ----------------
  const ITEM_HEIGHT = 80;
  const CONTAINER_HEIGHT = 384; // Tailwind max-h-96
  const { containerRef: dropdownRef, visibleItems, totalHeight, offsetY } = useVirtualList({
    items,
    itemHeight: ITEM_HEIGHT,
    containerHeight: CONTAINER_HEIGHT,
    onLoadMore: handleLoadMore,
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Search Input */}
      <div className="w-full flex items-center">
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-blue-500 w-full">
          <FiSearch className="text-gray-600 text-xl" />
          <input
            type="text"
            placeholder="Search for medicines, creams, syrups..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length > 1 && setShowDropdown(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSearchSubmit();
              }
            }}
            className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
          />
          {query && <IoMdClose className="text-gray-600 text-xl cursor-pointer" onClick={resetSearch} />}
        </div>
        <button onClick={handleSearchSubmit} className="bg-primary p-3 rounded-md ml-2 cursor-pointer">
          <FiSearch className="text-white text-xl" />
        </button>
      </div>

      {/* Dropdown */}
      {(showDropdown || (query.trim().length === 1) || (isTyping && query.trim().length > 1)) && (
        <div className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-lg border border-gray-100 z-50 overflow-hidden">
          {query.trim().length === 1 && (
            <p className="text-center py-3 text-gray-500 text-sm">
              Type at least 2 characters to search...
            </p>
          )}
          
          {(showDropdown || (isTyping && query.trim().length > 1)) && (
            <>
              {(loading || isSearching || isTyping) && items.length === 0 && (
                <p className="text-center py-3 text-gray-500 text-sm">
                  {isTyping ? 'Waiting for you to stop typing...' : isSearching ? 'Searching...' : 'Loading...'}
                </p>
              )}
              {!loading && !isSearching && !isTyping && items.length === 0 && query && (
                <p className="text-center py-3 text-gray-500 text-sm">No results found</p>
              )}
            </>
          )}

          {(showDropdown && items.length > 0) && (
            <div ref={dropdownRef} className="overflow-y-auto" style={{ height: CONTAINER_HEIGHT }}>
              <div style={{ height: totalHeight, position: 'relative' }}>
                <div style={{ transform: `translateY(${offsetY}px)`, position: 'absolute', top: 0, left: 0, right: 0 }}>
                  {visibleItems.map((med) => {
                    const discount =
                      med.mrp && med.sale_price
                        ? Math.round(((parseFloat(med.mrp) - parseFloat(med.sale_price)) / parseFloat(med.mrp)) * 100)
                        : 0;

                    const placeholderImage = "https://www.emedbucket.com/emedpro_img/uploads/product/main/thumb.png";

                    // Determine a valid image source
                    const imgSrc =
                      med.images && med.images.length > 0 && med.images[0]?.startsWith("http") && med.images[0]?.trim() !== ""
                        ? med.images[0]
                        : placeholderImage;

                    return (
                      <Link
                        key={med.id}
                        href={`/medicines/${med.id}`}
                        onClick={resetSearch}
                        className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                            <img
                              src={imgSrc}
                              alt={med.product_name}
                              className="object-contain w-full h-full p-1"
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.src = placeholderImage;
                              }}
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900 text-sm line-clamp-1">{med.product_name}</span>
                            <span className="text-xs text-gray-500">{med.packaging_size}</span>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-sm font-semibold text-gray-800">
                                ₹{med.sale_price ? parseFloat(med.sale_price).toFixed(2) : '0.00'}
                              </span>
                              {med.mrp && med.sale_price && med.mrp !== med.sale_price && (
                                <>
                                  <span className="text-xs line-through text-gray-400">₹{parseFloat(med.mrp).toFixed(2)}</span>
                                  <span className="text-xs text-green-600 font-semibold">{discount}% OFF</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="hidden sm:flex flex-col items-end text-xs">
                          <span className={`${med.in_stock === 'true' ? 'text-green-600' : 'text-red-500'} font-medium`}>
                            {med.in_stock === 'true' ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {showDropdown && loading && items.length > 0 && (
            <p className="text-center py-2 text-gray-500 text-xs">Loading more...</p>
          )}
        </div>
      )}
    </div>
  );
}
