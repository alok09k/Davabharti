'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOrders } from '@/features/order/orderThunks';
import OrderCard from './components/OrderCard';

export default function Orders() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const { orders, loading, error } = useAppSelector((state) => state.order);

  if (loading)
    return (
      <div className="text-center py-10 text-gray-600">Loading your orders...</div>
    );

  if (error)
    return (
      <div className="text-center py-10 text-red-500">Failed to load orders: {error}</div>
    );

  if (!orders || orders.length === 0)
    return (
      <div className="text-center py-10 text-gray-500">No orders found.</div>
    );

  return (
    <div className="bg-gray-50 px-4 py-10 min-h-screen">
      <div className="mx-auto max-w-6xl space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Orders</h2>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
