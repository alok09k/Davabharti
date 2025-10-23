'use client';

import React, { useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOrderDetail } from '@/features/order/orderThunks';
import {
  Package,
  MapPin,
  CalendarDays,
  FileText,
  IndianRupee,
  CreditCard,
  User,
  Truck,
  Pill,
  BadgeCheck,
} from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';
import Link from 'next/link';
import { GoArrowLeft } from 'react-icons/go';
import RemarkDrawer from '../components/RemarkDrawer';
import { setIsRemarkOpen } from '@/features/user-profile/userProfileSlice';

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const hasFetched = useRef(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderDetail(id as string));
    }
  }, [id, dispatch]);


  const { selectedOrder, loading, error } = useAppSelector((state) => state.order);

  const cancelHandler = () => {
    alert('Are you sure you want to cancel the order?');
    dispatch(setIsRemarkOpen(true));
  }

  const isRemarkOpen = useAppSelector((state => state.userProfile.isRemarkOpen))

  if (loading)
    return (
      <div className="flex items-center justify-center lg:ml-100 lg:mt-50">
        <div role="status">
          <svg
            aria-hidden="true"
            className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );

  if (!selectedOrder)
    return (
      <div className="flex justify-center items-center  lg:ml-80 lg:mt-30">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No order found</h3>
          <p className="text-gray-600">We couldn't find the order you're looking for.</p>
        </div>
      </div>
    );

  const order = selectedOrder?.order ?? selectedOrder;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <Link href="/user/orders">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
          >
            <GoArrowLeft className="text-lg" />
            <span className="font-medium">Back</span>
          </button>
        </Link>

        {
          order.orderStatus === 'CANCELLED_BY_CUSTOMER' ? <></> : <button className='className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-red-100 transition-all duration-200 cursor-pointer' onClick={() => cancelHandler()}>
            cancel
          </button>
        }

      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header with gradient */}
        <div className="bg-white   shadow-sm border p-6 mb-8 text-white  rounded-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="bg-gray-700 p-3 rounded-xl backdrop-blur-sm">
                <Package className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Order #{order.orderNo}</h1>
                <p className=" text-gray-600">
                  Placed on {format(new Date(order.orderDate), 'MMMM do, yyyy')}
                </p>
              </div>
            </div>
            <div
              className={`px-5 py-2 rounded-md text-blue-600 bg-blue-100 font-semibold text-sm shadow-lg`}
            >
              {order.deliveryStatus.replace('_', ' ')}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer & Address Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Customer Details</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-900 font-medium text-lg">{order.user.name}</p>
                  <p className="text-gray-600 flex items-center space-x-2">
                    <span>📧</span>
                    <span>{order.user.email}</span>
                  </p>
                  <p className="text-gray-600 flex items-center space-x-2">
                    <span>📱</span>
                    <span>+91 {order.user.phoneNumber}</span>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Delivery Address</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-900 font-medium">{order.deliveryAddress.name}</p>
                  <p className="text-gray-600">{order.deliveryAddress.addressLine1}</p>
                  {order.deliveryAddress.addressLine2 && (
                    <p className="text-gray-600">{order.deliveryAddress.addressLine2}</p>
                  )}
                  <p className="text-gray-600">
                    {order.deliveryAddress.cityDistrict} - {order.deliveryAddress.pincode}
                  </p>
                  <p className="text-gray-600">{order.deliveryAddress.state}</p>
                  <p className="text-gray-500 text-sm mt-3">
                    📞 +91 {order.deliveryAddress.phoneNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Status Timeline */}

            {/* Medicines List */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Pill className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Ordered Medicines</h3>
              </div>

              <div className="space-y-4">
                {order.lineItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                        <Pill className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.medicineName}</h4>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₹{item.subtotal}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span className="line-through">₹{item.mrpAtOrder}</span>
                        <span className="text-primary font-medium">₹{item.salePriceAtOrder}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prescription Images */}
            {order.prescriptions && order.prescriptions.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Prescription</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {order.prescriptions.map((prescription, index) => (
                    <div key={index} className="group cursor-pointer">
                      <div className="aspect-square rounded-xl border-2 border-gray-200 overflow-hidden group-hover:border-blue-500 transition-colors duration-200">
                        <img
                          src={prescription.imageUrl}
                          alt={`Prescription ${index + 1}`}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                        />
                      </div>
                      <p className="text-center text-sm text-gray-500 mt-2">Image {index + 1}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex gap-3 items-center mb-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ">Order Summary</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Items Total</span>
                  <span className="font-medium">₹{Number(order.totalAmount).toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-medium text-primary">
                    -₹{Number(order.discountAmount).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-medium text-primary">FREE</span>
                </div>

                <div className="border-t border-gray-200 pt-4 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total Amount</span>
                    <span className="text-xl font-bold text-primary">
                      ₹{Number(order.finalAmount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Information */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex gap-3 items-center mb-5">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ">Order Information</h3>
              </div>

              <div className="space-y-4 ">
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <CalendarDays className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Order Date</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {format(new Date(order.orderDate), 'dd MMM yyyy')}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <Package className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Order Type</span>
                  </div>
                  <span className="font-medium text-gray-900">{order.orderType}</span>
                </div>

                <div className="flex items-center justify-between py-2 my-4">
                  {/* Left label */}
                  <div className="flex items-center space-x-3">
                    <Package className="w-5 h-5 text-gray-400 shrink-0" />
                    <span className="text-gray-600">Order Status</span>
                  </div>

                  {/* Right status text */}
                  <span
                    className="font-medium text-gray-900 text-right break-words whitespace-normal max-w-[160px] sm:max-w-[220px] md:max-w-[300px] truncate"
                    title={order.orderStatus}
                  >
                    {order.orderStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Rx Status</span>
                  </div>
                  <span
                    className={`font-medium ${order.rxApprovalStatus === 'APPROVED'
                      ? 'text-green-600'
                      : order.rxApprovalStatus === 'REJECTED'
                        ? 'text-red-600'
                        : 'text-orange-600'
                      }`}
                  >
                    {order.rxApprovalStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex gap-3 items-center mb-5">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 ">Payment Information</h3>
              </div>

              <div className="space-y-4 ">
                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Payment</span>
                  </div>
                  <span className="font-medium text-gray-900">{order.payment.status}</span>
                </div>
                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Payment Ref</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {order.payment.paymentRef ? order.payment.paymentRef : 'N/A'}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Payment Date</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {order.payment.paymentDate ? order.payment.paymentDate : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isRemarkOpen && (
        <div className="fixed inset-0 flex justify-end bg-black/50 z-100">
          <RemarkDrawer />
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;
