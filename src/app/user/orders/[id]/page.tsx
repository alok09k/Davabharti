'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchDeliveryCharge, fetchOrderDetail, updateQuotationStatus } from '@/features/order/orderThunks';
import { setIsRemarkOpen } from '@/features/user-profile/userProfileSlice';
import { getFinalOrderStatus } from '@/utility/getFinalOrderStatus';
import { setShowReturnDrawer } from '@/features/user-profile/userProfileSlice';

import {
  Package, CalendarDays,
  FileText,
  CreditCard,
  User,
  Pill
} from 'lucide-react';
import { format } from 'date-fns';
import RemarkDrawer from '../components/RemarkDrawer';
import ReturnDrawer from '@/components/shared/return-drawer/ReturnDrawer';
import { Toast } from '@/components/ui/toast';
import Loader from '@/components/ui/loader';

type OrderType = 'PRODUCT' | 'PRESCRIPTION';

const OrderDetailPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (id) dispatch(fetchOrderDetail(id as string));
    if (id) dispatch(fetchDeliveryCharge());
  }, [id, dispatch]);

  const { deliveryCharges, selectedOrder, loading } = useAppSelector((s) => s.order);
  const [loadingAction, setLoadingAction] = useState(false);
  const isRemarkOpen = useAppSelector((s) => s.userProfile.isRemarkOpen);
  const showReturnDrawer = useAppSelector((state) => state.userProfile.showReturnDrawer);



  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-600">
        Loading order...
      </div>
    );
  }

  if (!selectedOrder) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No order found</h3>
          <p className="text-gray-600">We couldn’t find the order you’re looking for.</p>
        </div>
      </div>
    );
  }

  const order = selectedOrder.order ?? selectedOrder;
  const hasReturn = !!order.returnStatus;
  const finalStatus = getFinalOrderStatus(order);

  // const statusTagClass = (status: string) => {
  //   switch (status) {
  //     case 'Delivered':
  //       return 'bg-green-100 text-green-700 ring-1 ring-green-200';
  //     case 'Cancelled':
  //       return 'bg-red-100 text-red-700 ring-1 ring-red-200';
  //     case 'Order Confirmed':
  //     case 'Order Placed':
  //       return 'bg-blue-100 text-blue-700 ring-1 ring-blue-200';
  //     case 'Awaiting Prescription Approval':
  //     case 'Waiting for Quotation':
  //       return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';
  //     case 'Rejected by Vendor':
  //     case 'Rejected by Pharmacist':
  //       return 'bg-red-100 text-red-700 ring-1 ring-red-200';
  //     case 'Returned':
  //       return 'bg-purple-100 text-purple-700 ring-1 ring-purple-200';
  //     default:
  //       return 'bg-gray-100 text-gray-700 ring-1 ring-gray-200';
  //   }
  // };

  const statusTagClass = (status: string) => {
    switch (status) {
      // ✅ Delivery & Order Flow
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

      // ✅ Return Flow (New)
      case 'Return Initiated':
        return 'bg-yellow-100 text-yellow-700 ring-1 ring-yellow-200';
      case 'Return in Transit':
        return 'bg-blue-100 text-blue-700 ring-1 ring-blue-200';
      case 'Return Accepted':
        return 'bg-green-100 text-green-700 ring-1 ring-green-200';
      case 'Return Rejected':
        return 'bg-red-100 text-red-700 ring-1 ring-red-200';
      case 'Return Processing':
        return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200';

      // ✅ Default
      default:
        return 'bg-gray-100 text-gray-700 ring-1 ring-gray-200';
    }
  };


  const canCancel =
    order?.orderStatus !== 'CANCELLED_BY_CUSTOMER' &&
    order?.deliveryStatus !== 'DELIVERED' &&
    order?.deliveryStatus !== 'RETURNED' &&
    order?.rxApprovalStatus !== 'REJECTED' &&
    order?.vendorApprovalStatus !== 'DECLINED' &&
    order.quotationStatus === 'ACCEPTED';

  const deliveryDate = order?.deliveryDate ? new Date(order.deliveryDate) : null;

  const isWithin7Days =
    deliveryDate &&
    (new Date().getTime() - deliveryDate.getTime()) <= 7 * 24 * 60 * 60 * 1000; // 7 days in ms

  const canReturn =
    order?.deliveryStatus === 'DELIVERED' &&
    order?.orderStatus === 'COMPLETED' &&
    order?.returnStatus !== 'ACCEPTED' &&
    order?.returnStatus !== 'RETURN_COMPLETED' &&
    isWithin7Days;


  const router = useRouter();
  const handleQuotationStatus = async (status: 'ACCEPTED' | 'REJECTED') => {
    try {
      setLoadingAction(true);

      await dispatch(
        updateQuotationStatus({ id: order.id, quotationStatus: status })
      ).unwrap();

      // redirect
      if (status === 'ACCEPTED') {
        router.replace(`/user/orders/payment/${order.id}`);
      }
      else {
        router.back()
      }

    } catch (error) {
      Toast("Failed to update quotation status");
    } finally {
      setLoadingAction(false);
    }
  };



  const openCancel = () => dispatch(setIsRemarkOpen(true));
  const shipping = order.totalAmount < (deliveryCharges?.min_purchase_amount!) ? Number(deliveryCharges?.amount) : 0;
  return (
    <div className="min-h-screen bg-neutral-50">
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
              <li className="text-gray-900 font-medium">Order #{order.orderNo}</li>
            </ol>
          </nav>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order #{order.orderNo}</h1>
              <div className="text-gray-600 flex items-center">
                <div>Delivery Date:</div>
                <div>
                  {order.deliveryDate ? (
                    <span>

                      {new Date(order.deliveryDate).toLocaleDateString()}
                    </span>
                  ) : (
                    <div className='inline-flex items-center px-3 py-1.5 rounded-md font-semibold text-sm'>
                      Not Scheduled
                    </div>
                  )}
                </div>
              </div>

            </div>

            <div className={`inline-flex items-center px-3 py-1.5 rounded-md font-semibold text-sm ${statusTagClass(finalStatus)}`}>
              {finalStatus}
            </div>
          </div>
        </div>
      </div>

      {/* Content grid */}
      <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        {/* Top row: Order Details, Customer, Documents-like block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Order Details card */}
          <Card>
            <CardTitle>Order Details</CardTitle>
            <Divider />
            <InfoRow icon={<CalendarDays className="w-4 h-4 text-gray-400" />} label="Placed on" value={format(new Date(order.orderDate), 'dd MMM yyyy, hh:mm a')} />
            <InfoRow icon={<CreditCard className="w-4 h-4 text-gray-400" />} label="Payment Method" value={order?.payment?.paymentMethod || 'Online'} />
            <InfoRow icon={<Package className="w-4 h-4 text-gray-400" />} label="Order Type" value={(order.orderType as OrderType) || '-'} />
          </Card>

          {/* Customer Details card */}
          <Card >
            <CardTitle>Customer Details</CardTitle>
            <Divider />
            <InfoRow icon={<User className="w-4 h-4 text-gray-400" />} label="Customer" value={order.user?.name || '-'} />
            <InfoRow icon={<span className="text-gray-400">@</span>} label="Email" value={order.user?.email || '-'} />
            <InfoRow icon={<span className="text-gray-400">☎</span>} label="Phone" value={order.user?.phoneNumber ? `+91 ${order.user.phoneNumber}` : '-'} />
          </Card>

          {/* Documents-like (IDs) card */}

        </div>

        {/* Addresses row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardTitle>Documents</CardTitle>
            <Divider />
            <InfoRow icon={<FileText className="w-4 h-4 text-gray-400" />} label="Invoice" value={order.invoiceNumber ? `#${order.invoiceNumber}` : 'N/A'} />
            <InfoRow icon={<Package className="w-4 h-4 text-gray-400" />} label="Shipping" value={order.shippingRef || 'N/A'} />
          </Card>
          <Card>
            <CardTitle>Shipping Address</CardTitle>
            <Divider />
            <AddressBlock
              name={order.deliveryAddress?.name}
              line1={order.deliveryAddress?.addressLine1}
              line2={order.deliveryAddress?.addressLine2}
              city={order.deliveryAddress?.cityDistrict}
              pincode={order.deliveryAddress?.pincode}
              state={order.deliveryAddress?.state}
              phone={order.deliveryAddress?.phoneNumber}
            />
          </Card>
        </div>

        {/* Items table-like card */}
        <Card>
          <CardTitle>Order #{order.orderNo}</CardTitle>
          <Divider />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500">
                  <th className="py-3 text-left font-medium">Product</th>
                  <th className="py-3 text-left font-medium">SKU</th>
                  <th className="py-3 text-left font-medium">Qty</th>
                  <th className="py-3 text-left font-medium">Unit Price</th>
                  <th className="py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.lineItems?.map((item: any, i: number) => (
                  <tr key={i} className="border-t">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md border bg-white flex items-center justify-center">
                          <Pill className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.medicineName}</div>
                          {/* {item.deliveryDate && (
                            <div className="text-xs text-gray-500">
                              Delivery Date: {format(new Date(item.deliveryDate), 'dd/MM/yyyy')}
                            </div>
                          )} */}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600">{item.sku || '-'}</td>
                    <td className="py-4 text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-gray-600">₹{Number(item.salePriceAtOrder).toFixed(2)}</td>
                    <td className="py-4 text-right text-gray-900 font-medium">₹{Number(item.subtotal).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t">
                  <td colSpan={4} className="py-3 text-right text-gray-600">Subtotal</td>
                  <td className="py-3 text-right font-medium">₹{Number(order.totalAmount).toFixed(2)}</td>
                </tr>
                <tr className="border-t">
                  <td colSpan={4} className="py-3 text-right text-gray-600">Shipping</td>
                  <td className="py-3 text-right font-medium">+₹{Number(shipping).toFixed(2)}</td>
                </tr>
                {/* <tr>
                  <td colSpan={4} className="py-3 text-right text-gray-600">VAT (0%)</td>
                  <td className="py-3 text-right font-medium">₹0.00</td>
                </tr> */}
                {/* <tr>
                  <td colSpan={4} className="py-3 text-right text-gray-600">Shipping</td>
                  <td className="py-3 text-right font-medium">FREE</td>
                </tr> */}
                <tr className="border-t">
                  <td colSpan={4} className="py-3 text-right text-gray-900 text-base font-semibold">Grand Total</td>
                  <td className="py-3 text-right text-primary text-lg font-bold">₹{Number(order.finalAmount).toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {/* Payment Info (only when payment exists) */}
          {order?.payment && (
            <Card className="col-span-1">
              <CardTitle>Payment Information</CardTitle>
              <Divider />
              <InfoRow icon={<CreditCard className="w-4 h-4 text-gray-400" />} label="Payment Method" value={order.payment?.paymentMethod || 'N/A'} />
              <InfoRow icon={<CreditCard className="w-4 h-4 text-gray-400" />} label="Payment" value={order.payment?.status || 'N/A'} />
              <InfoRow icon={<CreditCard className="w-4 h-4 text-gray-400" />} label="Payment Ref" value={order.payment?.paymentRef || 'N/A'} />
              <InfoRow
                icon={<CreditCard className="w-4 h-4 text-gray-400" />}
                label="Payment Date"
                value={
                  order.payment?.paymentDate
                    ? format(new Date(order.payment.paymentDate), 'dd MMM yyyy, hh:mm a')
                    : 'N/A'
                }
              />
            </Card>
          )}

          {/* Quotation Box (only when quotation pending) */}
          {order.quotationStatus === 'PENDING' && !order.payment && (
            <Card className="p-5 bg-white border border-gray-200 shadow-sm rounded-xl flex flex-col justify-between">

              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Quotation Requires Your Approval
                </h2>

                <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg">
                  <svg className="w-5 h-5 text-yellow-600 mt-0.5" fill="none" stroke="currentColor"
                    strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M12 8v4m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z" />
                  </svg>

                  <p className="text-sm leading-relaxed">
                    A custom quotation has been prepared for your order.
                    Please review and choose to <span className="font-semibold">Accept</span> or
                    <span className="font-semibold">Reject</span>.
                    <br />
                    <span className="font-semibold">Note:</span> Auto expires in 2 days.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleQuotationStatus('ACCEPTED')}
                  className="cursor-pointer py-2.5 rounded-md bg-green-600 text-white font-medium hover:bg-green-700 transition"
                >
                  Accept Quotation
                </button>

                <button
                  onClick={() => handleQuotationStatus('REJECTED')}
                  className="cursor-pointer py-2.5 rounded-md bg-red-600 text-white font-medium hover:bg-red-700 transition"
                >
                  Reject Quotation
                </button>
              </div>

            </Card>
          )}


          {/* Order Summary */}
          <Card className="col-span-1">
            <CardTitle>Order Summary</CardTitle>
            <Divider />
            <div className="space-y-3">
              <SummaryRow label="Items Total" value={`₹${Number(order.totalAmount).toFixed(2)}`} />
              <SummaryRow label="Discount" value={`-₹${Number(order.discountAmount || 0).toFixed(2)}`} muted />
              <SummaryRow label="Shipping" value={`+₹${Number(shipping || 0).toFixed(2)}`} muted />
              <div className="border-t pt-3 mt-2">
                <SummaryRow
                  label={<span className="font-semibold text-gray-900">Total Amount</span>}
                  value={<span className="text-primary font-bold">₹{Number(order.finalAmount).toFixed(2)}</span>}
                />
              </div>
            </div>

            {canCancel && (
              <div className="mt-5">
                <button
                  onClick={openCancel}
                  className="w-full px-4 py-2 rounded-md bg-red-600 text-white font-medium hover:bg-red-700 transition cursor-pointer"
                >
                  Cancel Order
                </button>
              </div>
            )}

            {canReturn && (
              <div className="mt-5">
                <button
                  onClick={() => dispatch(setShowReturnDrawer(true))}
                  className="w-full px-4 py-2 rounded-md bg-red-600 text-white font-medium hover:bg-red-700 transition cursor-pointer"
                >
                  Return Order
                </button>
              </div>
            )}
          </Card>
        </div>

      </div>

      {/* Drawer */}
      {isRemarkOpen && (
        <div className="fixed inset-0 z-30 flex justify-end bg-black/40">
          <RemarkDrawer />
        </div>
      )}
      {showReturnDrawer && (
        <ReturnDrawer orderId={id as string} />
      )}
      {loadingAction && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center">
          <Loader />
        </div>
      )}

    </div>
  );
};

export default OrderDetailPage;

/* ---------- Small UI bits ---------- */

function Card({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`bg-white border shadow-sm hover:shadow transition ${className}`}>
      <div className="p-6">{children}</div>
    </section>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-gray-900">{children}</h3>;
}

function Divider() {
  return <div className="my-4 h-px bg-gray-100" />;
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-2 text-gray-600 font-semibold">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-gray-900">{value}</div>
    </div>
  );
}

function AddressBlock({
  name,
  line1,
  line2,
  city,
  pincode,
  state,
  phone,
}: {
  name?: string;
  line1?: string;
  line2?: string;
  city?: string;
  pincode?: string | number;
  state?: string;
  phone?: string | number;
}) {
  return (
    <div className="space-y-1 text-gray-700">
      {name && <p className="font-medium text-gray-900">{name}</p>}
      {line1 && <p>{line1}</p>}
      {line2 && <p>{line2}</p>}
      {(city || pincode) && (
        <p>
          {city} {city && pincode ? '-' : ''} {pincode}
        </p>
      )}
      {state && <p>{state}</p>}
      {phone && <p className="text-gray-500 text-sm mt-2">+91 {phone}</p>}
    </div>
  );
}

function SummaryRow({
  label,
  value,
  muted,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className={`text-gray-600 ${muted ? 'opacity-80' : ''}`}>{label}</span>
      <span className="text-gray-900">{value}</span>
    </div>
  );
}
