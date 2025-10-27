interface OrderStatusInput {
  orderType: 'PRODUCT' | 'PRESCRIPTION';
  orderStatus: string;
  deliveryStatus?: string;
  rxApprovalStatus?: string;
  vendorApprovalStatus?: string;
   returnStatus?: string;
}

export function getFinalOrderStatus(order: OrderStatusInput): string {
  const {
    orderType,
    orderStatus,
    deliveryStatus,
    rxApprovalStatus,
    vendorApprovalStatus,
    returnStatus
  } = order;

  // ✅ Handle final states first
  if (orderStatus === 'CANCELLED_BY_CUSTOMER') return 'Cancelled';

  // 🆕 Handle return flow first (to override Delivered)
if (returnStatus && typeof returnStatus === 'string') {
  switch (order.returnStatus) {
    case 'RETURN_INIT':
      return 'Return Initiated';
    case 'RETURN_SHIPPED':
      return 'Return in Transit';
    case 'RETURN_COMPLETED':
      return 'Returned';
    case 'ACCEPTED':
      return 'Return Accepted';
    case 'DECLINED':
      return 'Return Rejected';
    default:
      return 'Return Processing';
  }
}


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
