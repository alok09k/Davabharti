'use client';

import { useRouter } from 'next/navigation';
import { Package, IndianRupee, CalendarDays, FileText } from 'lucide-react';
import { format } from 'date-fns';

interface Order {
  id: string;
  orderNo: string;
  orderDate: string;
  orderStatus: string;
  deliveryStatus: 'PENDING' | 'IN_PROGRESS' | 'DELIVERED' | 'RETURNED' | string;
  totalAmount: string;
  rxApprovalStatus: string;
  finalAmount: string;
}

export default function OrderCard({ order }: { order: Order }) {
  const router = useRouter();

  const handleView = () => {
    router.push(`/user/orders/${order.id}`);
  };

  // ✅ Delivery Status Badge Colors
  const statusClass = (status: string) => {
    switch (status.toUpperCase()) {
      case 'DELIVERED':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'RETURNED':
        return 'bg-purple-100 text-purple-700 border border-purple-200';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  return (
    <div
      onClick={handleView}
      className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all p-5 cursor-pointer"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          <p className="font-semibold text-gray-900">
            Order #{order.orderNo}
          </p>
        </div>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${statusClass(
            order.deliveryStatus
          )}`}
        >
          {order.deliveryStatus
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (char) => char.toUpperCase())}
        </span>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        {/* Date */}
        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-gray-500" />
          <div>
            <p className="text-gray-500">Placed On</p>
            <p className="font-medium text-gray-800">
              {format(new Date(order.orderDate), 'dd MMM yyyy, hh:mm a')}
            </p>
          </div>
        </div>

        {/* Rx Approval */}
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-500" />
          <div>
            <p className="text-gray-500">Rx Approval</p>
            <p
              className={`font-medium text-sm ${order.rxApprovalStatus === 'APPROVED'
                  ? 'text-green-600'
                  : order.rxApprovalStatus === 'REJECTED'
                    ? 'text-red-600'
                    : 'text-orange-600'
                }`}
            >
              {order.rxApprovalStatus}
            </p>
          </div>
        </div>

        {/* Amount */}
        <div className="flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-gray-500" />
          <div>
            <p className="text-gray-500">Final Amount</p>
            <p className="font-semibold text-gray-900">
              ₹{Number(order.finalAmount).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Order Status */}
        <div className="flex items-start gap-2 max-w-full">
          <span className="text-gray-500 text-sm shrink-0">Order Status:</span>
          <span
            className="font-medium text-gray-800 break-words whitespace-normal text-sm max-w-[200px] sm:max-w-[300px] md:max-w-[400px]"
            title={order.orderStatus} // shows full text on hover
          >
            {order.orderStatus.replace(/_/g, ' ')} {/* optional: make it readable */}
          </span>
        </div>

      </div>

      {/* Footer */}
      <div className="flex justify-end mt-5">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleView();
          }}
          className="text-primary text-sm font-medium hover:underline flex items-center gap-1 transition"
        >
          View Details →
        </button>
      </div>
    </div>
  );
}
