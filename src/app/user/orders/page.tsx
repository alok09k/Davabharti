// 'use client';

// import { useEffect } from 'react';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { fetchOrders } from '@/features/order/orderThunks';
// import OrderCard from './components/OrderCard';
// import { Package } from 'lucide-react';

// export default function Orders() {
//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     dispatch(fetchOrders());
//   }, [dispatch]);

//   const { orders, loading, error } = useAppSelector((state) => state.order);

//   if (loading)
//     return (
//       <div className="flex items-center justify-center lg:ml-100 lg:mt-50">
//         <div role="status">
//           <svg
//             aria-hidden="true"
//             className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
//             viewBox="0 0 100 101"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
//               fill="currentColor"
//             />
//             <path
//               d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
//               fill="currentFill"
//             />
//           </svg>
//           <span>Loading...</span>
//         </div>
//       </div>
//     );

//   if (error)
//     return <div className="text-center py-10 text-red-500">Failed to load orders: {error}</div>;

//   if (!orders || orders.length === 0)
//     return (
//       <div className="flex justify-center items-center p-10 lg:ml-70 lg:mt-20 ">
//         <div className="text-center">
//           <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
//             <Package className="w-8 h-8 text-gray-400" />
//           </div>
//           <h3 className="text-lg font-semibold text-gray-900 mb-2">No order found</h3>
//           <p className="text-gray-600">We couldn't find the order you're looking for.</p>
//         </div>
//       </div>
//     );

//   return (
//     <div className="bg-gray-50 px-4 py-1">
//       <div className="mx-auto max-w-6xl space-y-6">
//         <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Orders</h2>
//         {orders.map((order) => (
//           <OrderCard key={order.id} order={order} />
//         ))}
//       </div>
//     </div>
//   );
// }

'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOrders } from '@/features/order/orderThunks';
import OrderCard from './components/OrderCard';
import { AlertTriangle, Package } from 'lucide-react';
import { getToken } from '@/features/auth/utils/tokenManager';

const CHUNK_SIZE = 10; // items to add per scroll event

export default function Orders() {
  const dispatch = useAppDispatch();
  const { orders, loading, error } = useAppSelector((state) => state.order);

  // state for client-side chunking
  const [visibleCount, setVisibleCount] = useState<number>(CHUNK_SIZE);

  // reset visible count when orders change (for example after new fetch)
  useEffect(() => {
    setVisibleCount(CHUNK_SIZE);
  }, [orders]);

  // initial fetch (fetchOrders should fetch the whole list if backend has no pagination)
  useEffect(() => {
    const token = getToken();
    if (token) {
      dispatch(fetchOrders());
    }
  }, [dispatch]);

  // IntersectionObserver to observe the last visible card
  const observer = useRef<IntersectionObserver | null>(null);
  const lastOrderRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisibleCount((prev) => {
            const next = Math.min(prev + CHUNK_SIZE, orders.length);
            return next;
          });
        }
      });

      observer.current.observe(node);
    },
    [orders.length]
  );

  // Derived flags
  const hasMore = orders && visibleCount < orders.length;
  const visibleOrders = orders ? orders.slice(0, visibleCount) : [];

  if (loading && (!orders || orders.length === 0))
    return (
      <div className="flex items-center justify-center ">
        <div role="status" className="flex flex-col items-center">
          <svg
            aria-hidden="true"
            className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600 mb-2"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071Z"
              fill="currentFill"
            />
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="max-w-md mt-10 flex flex-col items-center gap-3 p-6 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-700 shadow-sm">
        <p className="font-semibold text-lg flex items-center gap-4">
          <AlertTriangle className="w-8 h-8" /> Failed to load orders
        </p>
        <p className="text-sm opacity-80">{error}</p>
      </div>
    );

  if (!orders || orders.length === 0)
    return (
      <div className="flex justify-center items-center mt-5 lg:mt-25 ">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No order found</h3>
          <p className="text-gray-600">We couldn't find the order you're looking for.</p>
        </div>
      </div>
    );

  return (
    <div className="bg-gray-50 px-4 py-2 h-[60dvh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
      <div className="mx-auto max-w-6xl space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Orders</h2>

        {visibleOrders.map((order, index) => {
          const isLastVisible = index === visibleOrders.length - 1;
          if (isLastVisible) {
            return (
              <div ref={lastOrderRef} key={order.id}>
                <OrderCard order={order} />
              </div>
            );
          }
          return <OrderCard key={order.id} order={order} />;
        })}

        {/* Local loading indicator when expanding chunks */}
        {hasMore && (
          <div className="text-center py-4 text-gray-500 text-sm">Loading more orders...</div>
        )}
      
        {/* Optional: hint when all loaded */}
        {!hasMore && orders.length > 0 && (
          <div className="text-center py-4 text-gray-400 text-sm">You've reached the end.</div>
        )}
      </div>
    </div>
  );
}
