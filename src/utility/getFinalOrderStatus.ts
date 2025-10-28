// ================= Display Enum =================
export enum DisplayOrderStatus {
  PROCESSING = "Processing",
  PAYMENT_PENDING = "Payment Pending",
  PAYMENT_FAILED = "Payment Failed",
  PAYMENT_COMPLETED = "Payment Completed",
  AWAITING_PRESCRIPTION_APPROVAL = "Awaiting Prescription Approval",
  REJECTED_BY_PHARMACIST = "Rejected by Pharmacist",
  AWAITING_VENDOR_CONFIRMATION = "Awaiting Vendor Confirmation",
  REJECTED_BY_VENDOR = "Rejected by Vendor",
  ORDER_CONFIRMED = "Order Confirmed",
  SHIPPED = "Shipped",
  OUT_FOR_DELIVERY = "Out for Delivery",
  DELIVERED = "Delivered",
  RETURN_INITIATED = "Return Initiated",
  RETURN_IN_PROGRESS = "Return In Progress",
  RETURNED = "Returned",
  CANCELLED = "Cancelled"
}

// ================ Input Interface ================
export interface OrderStatusInput {
  orderType: 'PRODUCT' | 'PRESCRIPTION';
  orderStatus: string;
  deliveryStatus?: string;
  rxApprovalStatus?: string;
  vendorApprovalStatus?: string;
  returnStatus?: string;
  paymentStatus?: string;
}

// =============== Main Utility ==================
export function getFinalOrderStatus(order: OrderStatusInput): string {
  const {
    orderStatus,
    deliveryStatus,
    rxApprovalStatus,
    vendorApprovalStatus,
    returnStatus,
    paymentStatus
  } = order;

  // 1. Handle Return Flow
  if (returnStatus) {
    switch (returnStatus) {
      case 'RETURN_INIT':
        return DisplayOrderStatus.RETURN_INITIATED;
      case 'RETURN_SHIPPED':
      case 'RETURN_RECEIVED_FROM_CUSTOMER':
      case 'RETURN_REACHED_TO_VENDOR':
      case 'REFUND_INIT':
        return DisplayOrderStatus.RETURN_IN_PROGRESS;
      case 'RETURN_COMPLETED':
        return DisplayOrderStatus.RETURNED;
      default:
        break;
    }
  }

  // 2. Cancel Flow
  if (orderStatus === 'CANCELLED_BY_CUSTOMER' || orderStatus === 'REJECTED') {
    return DisplayOrderStatus.CANCELLED;
  }

  // 3. Payment Status
  if (paymentStatus) {
    if (paymentStatus === 'UNPAID') return DisplayOrderStatus.PAYMENT_PENDING;
    if (paymentStatus === 'FAILED') return DisplayOrderStatus.PAYMENT_FAILED;
    if (paymentStatus === 'PAID') return DisplayOrderStatus.PAYMENT_COMPLETED;
  }

  // 4. Delivery Flow
  if (deliveryStatus) {
    if (deliveryStatus === 'SHIPPED') return DisplayOrderStatus.SHIPPED;
    if (deliveryStatus === 'OUT_FOR_DELIVERY') return DisplayOrderStatus.OUT_FOR_DELIVERY;
    if (deliveryStatus === 'DELIVERED') return DisplayOrderStatus.DELIVERED;
  }

  // 5. Prescription Approval Flow
  if (rxApprovalStatus) {
    if (rxApprovalStatus === 'PENDING') return DisplayOrderStatus.AWAITING_PRESCRIPTION_APPROVAL;
    if (rxApprovalStatus === 'REJECTED') return DisplayOrderStatus.REJECTED_BY_PHARMACIST;
  }

  // 6. Vendor Approval Flow
  if (vendorApprovalStatus) {
    if (vendorApprovalStatus === 'PENDING') return DisplayOrderStatus.AWAITING_VENDOR_CONFIRMATION;
    if (vendorApprovalStatus === 'DECLINED') return DisplayOrderStatus.REJECTED_BY_VENDOR;
    if (vendorApprovalStatus === 'ACCEPTED') return DisplayOrderStatus.ORDER_CONFIRMED;
  }

  // 7. Fallback
  return DisplayOrderStatus.PROCESSING;
}
