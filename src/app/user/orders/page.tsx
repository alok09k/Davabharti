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
import { AlertTriangle, Package, Search } from 'lucide-react';
import { getToken } from '@/features/auth/utils/tokenManager';
import { useSearchParams, useRouter } from 'next/navigation';

const CHUNK_SIZE = 10;

export default function Orders() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { orders, loading, error } = useAppSelector((state) => state.order);

  // -------------------------
  // Load query params from URL on first render
  // -------------------------
  const initialSearch = searchParams.get('search_term') || '';
  const initialStatus = searchParams.get('orderStatus') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [orderStatus, setOrderStatus] = useState(initialStatus);

  // -------------------------
  // Client-side chunking
  // -------------------------
  const [visibleCount, setVisibleCount] = useState(CHUNK_SIZE);

  useEffect(() => {
    setVisibleCount(CHUNK_SIZE);
  }, [orders]);

  // -----------------------------
  // Update URL when filters change
  // -----------------------------
  const updateURL = (search: string, status: string) => {
    const params = new URLSearchParams();

    if (search) params.set('search_term', search);
    if (status) params.set('orderStatus', status);

    const qs = params.toString();
    router.replace(qs ? `/user/orders?${qs}` : `/user/orders`);
  };

  // -----------------------------
  // Fetch when filters change
  // -----------------------------
  useEffect(() => {
    const token = getToken();
    if (!token) return;

    updateURL(searchTerm, orderStatus);

    const delay = setTimeout(() => {
      dispatch(
        fetchOrders({
          search_term: searchTerm || '',
          orderStatus: orderStatus || '',
        })
      );
    }, 400);

    return () => clearTimeout(delay);
  }, [dispatch, searchTerm, orderStatus]);

  // -----------------------------
  // Infinite scroll logic
  // -----------------------------
  const observer = useRef<IntersectionObserver | null>(null);

  const lastOrderRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + CHUNK_SIZE, orders.length));
        }
      });

      observer.current.observe(node);
    },
    [orders.length]
  );

  const hasMore = orders && visibleCount < orders.length;
  const visibleOrders = orders ? orders.slice(0, visibleCount) : [];

  // -----------------------------
  // UI STATES
  // -----------------------------
  if (loading && (!orders || orders.length === 0))
    return (
      <div className="flex items-center justify-center ">
        <div role="status" className="flex flex-col items-center">
          <svg
            aria-hidden="true"
            className="w-8 h-8 text-gray-200 animate-spin fill-blue-600 mb-2"
            viewBox="0 0 100 101"
          >
            <path
              d="M100 50.59C100 78.20 77.61 100.59 50 100.59C22.38 100.59 0 78.20 0 50.59C0 22.97 22.38 0.59 50 0.59C77.61 0.59 100 22.97 100 50.59Z"
              fill="currentColor"
            />
            <path
              d="M93.96 39.04C96.39 38.40 97.86 35.91 97.00 33.55C95.29 28.82 92.87 24.36 89.81 20.35C85.84 15.11 80.88 10.72 75.21 7.41C69.54 4.10 63.27 1.94 56.76 1.05C51.76 0.36 46.69 0.44 41.73 1.27C39.26 1.69 37.81 4.19 38.45 6.62C39.08 9.04 41.56 10.47 44.05 10.10Z"
              fill="currentFill"
            />
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="max-w-md mt-10 flex flex-col items-center gap-3 p-6 rounded-lg bg-yellow-50 border text-yellow-700">
        <p className="font-semibold text-lg flex items-center gap-4">
          <AlertTriangle className="w-8 h-8" /> Failed to load orders
        </p>
        <p className="text-sm opacity-80">{error}</p>
      </div>
    );

  if (!orders || orders.length === 0)
    return (
      <div className="flex justify-center items-center mt-5">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No order found</h3>
          <p className="text-gray-600">We couldn't find any orders.</p>
        </div>
      </div>
    );

  return (
    <div className="bg-gray-50 px-4 py-2 h-[60dvh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
      <div className="mx-auto max-w-6xl space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">My Orders</h2>

        {/* SEARCH + FILTER BAR */}
        <div className="flex gap-3 items-center bg-white p-3 rounded-lg shadow-sm border">
          <div className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-gray-50 flex-1">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search order number..."
              className="bg-transparent outline-none flex-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="border rounded-lg px-3 py-2 bg-gray-50 text-gray-700"
            value={orderStatus}
            onChange={(e) => setOrderStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="PLACED">Placed</option>
            <option value="PAYMENT_INITIATED">Payment Initiated</option>
            <option value="PAYMENT_FAILED">Payment Failed</option>
            <option value="CANCELLED_BY_CUSTOMER">Cancelled</option>
            <option value="REJECTED">Rejected</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        {/* ORDERS LIST */}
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

        {hasMore && (
          <div className="text-center py-4 text-gray-500 text-sm">Loading more orders...</div>
        )}

        {!hasMore && orders.length > 0 && (
          <div className="text-center py-4 text-gray-400 text-sm">You've reached the end.</div>
        )}
      </div>
    </div>
  );
}

