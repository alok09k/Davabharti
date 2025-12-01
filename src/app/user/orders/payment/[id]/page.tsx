'use client';

import { useForm, Controller } from 'react-hook-form';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOrderDetail } from '@/features/order/orderThunks';
import { updatePrescriptionOrderPaymentApi } from '@/features/order/orderApi';
import { setIsRemarkOpen } from '@/features/user-profile/userProfileSlice';
import { getFinalOrderStatus } from '@/utility/getFinalOrderStatus';
import Loader from '@/components/ui/loader';
import { GoArrowLeft } from 'react-icons/go';
import Link from 'next/link';
import { Package } from 'lucide-react';
import RemarkDrawer from '../../components/RemarkDrawer';


interface PaymentForm {
  paymentOption: 'Online' | 'COD';
}

export default function PrescriptionOrderPaymentPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isProcessing, setIsProcessing] = useState(false);

  const { control, handleSubmit, watch } = useForm<PaymentForm>({
    defaultValues: { paymentOption: 'Online' },
  });

  const selectedPayment = watch('paymentOption');
  const { selectedOrder, loading } = useAppSelector((state) => state.order);
  const isRemarkOpen = useAppSelector((state) => state.userProfile.isRemarkOpen);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderDetail(id as string));
    }
  }, [id, dispatch]);

  // if someone access this page if payment done it will redirect to order list 
  useEffect(() => {
    if (selectedOrder && selectedOrder.payment) {
      console.log(selectedOrder)
      router.replace(`/user/orders`)
    }
  }, [selectedOrder, dispatch]);

  const confirmPaymentHandler = async (data: PaymentForm) => {
    if (!selectedOrder || !id) {
      console.error('Missing order data');
      alert('Order data is missing. Please try again.');
      return;
    }

    setIsProcessing(true);

    try {
      console.log('🔄 Starting payment process for order:', id);
      console.log('💰 Selected payment method:', data.paymentOption);

      // First, update payment method via PATCH API for both COD and Online
      const updateResult = await updatePrescriptionOrderPaymentApi(id as string, data.paymentOption);
      console.log('✅ Payment method updated successfully:', updateResult);

      if (data.paymentOption === 'COD') {
        // For COD, order is now confirmed - redirect to orders page
        console.log('🚚 COD order confirmed - redirecting to orders page');
        alert('COD order confirmed successfully!');
        router.push('/user/orders');

      } else {
        // For Online payment, initiate payment gateway
        console.log('🌐 Initiating online payment for order:', id);

        const paymentUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/payment/initiate?orderId=${id}`;
        console.log('🔄 Payment gateway URL:', paymentUrl);

        // Open payment in new tab
        const newWindow = window.open(paymentUrl, '_blank');

        if (newWindow) {
          console.log('✅ Payment gateway opened in new tab');
          // Redirect to orders page after a short delay
          setTimeout(() => {
            router.push('/user/orders');
          }, 1000);
        } else {
          // If popup blocked, redirect in same window
          console.log('⚠️ Popup blocked, redirecting in same window');
          window.location.href = paymentUrl;
        }
      }
      router.replace(`/user/orders/${order.id}`);
    } catch (error) {
      console.error('💥 Payment processing failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Payment processing failed. Please try again.';
      alert(`Payment failed: ${errorMessage}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const openCancel = () => dispatch(setIsRemarkOpen(true));

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-[60vh]">
        <Loader />
      </div>
    );
  }

  if (!selectedOrder) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <Package className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Order not found</h3>
        <p className="text-gray-600">We couldn't find the order you're looking for.</p>
      </div>
    );
  }

  // Use the same data structure handling as your order detail page
  const order = (selectedOrder as any).order ?? selectedOrder;
  const finalStatus = getFinalOrderStatus(order);

  // Safe data access with fallbacks
  const orderNumber = order?.orderNo || 'N/A';
  const finalAmount = order?.finalAmount ? Number(order.finalAmount).toFixed(2) : '0.00';
  const rxStatus = order?.rxApprovalStatus ? order.rxApprovalStatus.replace(/_/g, ' ') : 'N/A';
  const rxStatusColor = order?.rxApprovalStatus === 'APPROVED' ? 'text-green-600' : 'text-orange-600';

  const deliveryAddress = order?.deliveryAddress;
  const lineItems = order?.lineItems || [];

  // Cancel order logic - same as order detail page
  const canCancel =
    order?.orderStatus !== 'CANCELLED_BY_CUSTOMER' &&
    order?.deliveryStatus !== 'DELIVERED' &&
    order?.deliveryStatus !== 'RETURNED' &&
    order?.rxApprovalStatus !== 'REJECTED' &&
    order?.vendorApprovalStatus !== 'DECLINED'
    ;

  const statusTagClass = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700 ring-1 ring-green-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-700 ring-1 ring-red-200';
      case 'Order Confirmed':
      case 'Order Placed':
        return 'bg-blue-100 text-blue-700 ring-1 ring-blue-200';
      case 'Awaiting Prescription Approval':
      case 'Waiting for Quotation':
        return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';
      case 'Order Rejected':
      case 'Rejected by Vendor':
      case 'Rejected by Pharmacist':
        return 'bg-red-100 text-red-700 ring-1 ring-red-200';
      case 'Returned':
        return 'bg-purple-100 text-purple-700 ring-1 ring-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 ring-1 ring-gray-200';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top header + breadcrumbs */}
      <div className="border-b bg-white mx-4">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <nav className="text-sm text-gray-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/user/orders" className="hover:text-gray-700">
                  Orders
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Order #{orderNumber}</li>
            </ol>
          </nav>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order #{orderNumber}</h1>
              <p className="text-gray-600">
                Complete your payment to confirm order
              </p>
            </div>

            <div className={`inline-flex items-center px-3 py-1.5 rounded-md font-semibold text-sm ${statusTagClass(finalStatus)}`}>
              {finalStatus}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl sm:px-6 sm:py-5 lg:max-w-4xl lg:px-8">
        {/* Back Button */}
        <div className="flex items-center pt-5">
          <Link href="/user/orders">
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
            >
              <GoArrowLeft className="text-lg" />
              <span className="font-medium">Back to Orders</span>
            </button>
          </Link>
        </div>

        {/* Order Summary */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-medium">#{orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-semibold text-primary text-lg">
                ₹{finalAmount}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">RX Status:</span>
              <span className={`font-medium ${rxStatusColor}`}>
                {rxStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h2>
          <div className="text-gray-600 leading-relaxed">
            {deliveryAddress ? (
              <>
                <span className="block font-semibold text-gray-800">
                  {deliveryAddress.name || 'N/A'}
                </span>
                {deliveryAddress.addressLine1 && (
                  <span className="block">{deliveryAddress.addressLine1}</span>
                )}
                {deliveryAddress.addressLine2 && (
                  <span className="block">{deliveryAddress.addressLine2}</span>
                )}
                <span className="block">
                  {deliveryAddress.cityDistrict} - {deliveryAddress.pincode}
                </span>
                <span className="block">{deliveryAddress.state}</span>
                <span className="block text-gray-600 text-xs mt-1">
                  +91 {deliveryAddress.phoneNumber}
                </span>
              </>
            ) : (
              <p className="text-gray-500">No delivery address available</p>
            )}
          </div>
        </div>

        {/* Order Items */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Items</h2>
          <div className="space-y-4">
            {lineItems.length > 0 ? (
              lineItems.map((item: any, index: number) => (
                <div key={`${item.medicineId}-${index}`} className="flex justify-between items-center py-3 border-b">
                  <div>
                    <p className="font-medium text-gray-900">{item.medicineName}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{Number(item.subtotal).toFixed(2)}</p>
                    <p className="text-sm text-gray-600">
                      ₹{Number(item.salePriceAtOrder).toFixed(2)} each
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No items in this order</p>
            )}
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
          <form onSubmit={handleSubmit(confirmPaymentHandler)}>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Payment Method</h2>

            <Controller
              name="paymentOption"
              control={control}
              render={({ field }) => (
                <div className="space-y-4">
                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      value="Online"
                      checked={field.value === 'Online'}
                      onChange={() => field.onChange('Online')}
                      className="text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <span className="text-gray-700 font-medium">Online Payment</span>
                      <p className="text-sm text-gray-600 mt-1">
                        Pay securely with credit/debit card, UPI, or net banking
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      value="COD"
                      checked={field.value === 'COD'}
                      onChange={() => field.onChange('COD')}
                      className="text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <span className="text-gray-700 font-medium">Cash on Delivery (COD)</span>
                      <p className="text-sm text-gray-600 mt-1">
                        Pay when you receive your order
                      </p>
                    </div>
                  </label>
                </div>
              )}
            />

            {/* Payment Flow Explanation */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                {selectedPayment === 'COD'
                  ? 'Your order will be confirmed and our team will contact you for delivery.'
                  : 'You will be redirected to our secure payment gateway to complete your transaction.'
                }
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-4">
              {/* Confirm Payment Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-primary text-white text-sm font-medium py-3 rounded-lg cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader />
                    <span>Processing...</span>
                  </div>
                ) : selectedPayment === 'COD' ? (
                  'Confirm COD Order'
                ) : (
                  'Proceed to Payment'
                )}
              </button>

              {/* Cancel Order Button */}
              {canCancel && (
                <button
                  type="button"
                  onClick={openCancel}
                  className="w-full px-4 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition cursor-pointer"
                >
                  Cancel Order
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Cancel Order Drawer */}
      {isRemarkOpen && (
        <div className="fixed inset-0 z-30 flex justify-end bg-black/40">
          <RemarkDrawer />
        </div>
      )}
    </div>
  );
}