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

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!hasFetched.current && id) {
      hasFetched.current = true;
      dispatch(fetchOrderDetail(id as string));
    }
  }, [dispatch, id]);

  const { selectedOrder, loading, error } = useAppSelector((state) => state.order);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-pulse flex space-x-4">
          <div className="rounded-full bg-gray-200 h-12 w-12"></div>
          <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load order</h3>
          <p className="text-gray-600 max-w-md">{error}</p>
        </div>
      </div>
    );

  if (!selectedOrder)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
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
            <div className={`px-5 py-2 rounded-md text-blue-600 bg-blue-100 font-semibold text-sm shadow-lg`}>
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
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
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
                  <span className="font-medium text-primary">-₹{Number(order.discountAmount).toFixed(2)}</span>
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
                  <span className={`font-medium ${order.rxApprovalStatus === 'APPROVED' ? 'text-green-600' :
                    order.rxApprovalStatus === 'REJECTED' ? 'text-red-600' :
                      'text-orange-600'
                    }`}>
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
                  <span className="font-medium text-gray-900">{order.payment.paymentRef ? order.payment.paymentRef : "N/A"}</span>
                </div>

                <div className="flex items-center justify-between py-2 my-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">Payment Date</span>
                  </div>
                  <span className="font-medium text-gray-900">{order.payment.paymentDate ? order.payment.paymentDate : "N/A"}</span>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;