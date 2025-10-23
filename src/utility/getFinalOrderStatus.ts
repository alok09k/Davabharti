interface OrderStatusInput {
  orderType: 'PRODUCT' | 'PRESCRIPTION';
  orderStatus: string;
  deliveryStatus?: string;
  rxApprovalStatus?: string;
  vendorApprovalStatus?: string;
}

export function getFinalOrderStatus(order: OrderStatusInput): string {
  const {
    orderType,
    orderStatus,
    deliveryStatus,
    rxApprovalStatus,
    vendorApprovalStatus,
  } = order;

  // ✅ Handle final states first
  if (orderStatus === 'CANCELLED_BY_CUSTOMER') return 'Cancelled';
  if (deliveryStatus === 'DELIVERED') return 'Delivered';
  if (deliveryStatus === 'RETURNED') return 'Returned';

  // ✅ Logic for PRODUCT Orders
  if (orderType === 'PRODUCT') {
    // if (orderStatus === 'DRAFT') return 'Payment Pending';

    if (orderStatus === 'PLACED') {
      if (rxApprovalStatus === 'PENDING') return 'Awaiting Prescription Approval';
      if (rxApprovalStatus === 'REJECTED') return 'Rejected by Pharmacist';

      if (rxApprovalStatus === 'APPROVED') {
        if (vendorApprovalStatus === 'PENDING') return 'Prescription Approved';
        if (vendorApprovalStatus === 'ACCEPTED') return 'Order Confirmed';
        if (vendorApprovalStatus === 'DECLINED') return 'Rejected by Vendor';
      }

      if (rxApprovalStatus === 'NOT_REQUIRED') {
        if (vendorApprovalStatus === 'PENDING') return 'Order Placed';
        if (vendorApprovalStatus === 'ACCEPTED') return 'Order Confirmed';
        if (vendorApprovalStatus === 'DECLINED') return 'Rejected by Vendor';
      }
    }
  }

  // ✅ Logic for PRESCRIPTION Orders
  if (orderType === 'PRESCRIPTION') {
    if (orderStatus === 'DRAFT') {
      if (rxApprovalStatus === 'PENDING') return 'Waiting for Quotation';
      if (rxApprovalStatus === 'REJECTED') return 'Rejected by Pharmacist';
      if (rxApprovalStatus === 'APPROVED') return 'Prescription Approved';
    }

    if (orderStatus === 'PLACED') {
      if (vendorApprovalStatus === 'PENDING') return 'Order Placed';
      if (vendorApprovalStatus === 'ACCEPTED') return 'Order Confirmed';
      if (vendorApprovalStatus === 'DECLINED') return 'Rejected by Vendor';
    }
  }

  // ✅ Fallback for unknown/unhandled cases
  return 'Processing';
}
