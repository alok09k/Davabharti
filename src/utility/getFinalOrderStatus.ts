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
  ORDER_REJECTED = "Order Rejected",
  SHIPPED = "Shipped",
  OUT_FOR_DELIVERY = "Out for Delivery",
  DELIVERED = "Delivered",
  RETURN_INITIATED = "Return Initiated",
  RETURN_IN_PROGRESS = "Return In Progress",
  RETURNED = "Returned",
  CANCELLED = "Cancelled",
  RETURN_ACCEPTED = "Return Accepted",
  RETURN_DECLINED = "Return Declined",
  RETURN_IN_TRANSIT = "Return In Transit",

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
    paymentStatus,
  } = order;

  // -------------------------------------------------
  // 1. RETURN FLOW (Always highest priority)
  // -------------------------------------------------
  if (returnStatus) {
    switch (returnStatus) {
      case "RETURN_INIT":
        return DisplayOrderStatus.RETURN_INITIATED;

      case "ACCEPTED":
        return DisplayOrderStatus.RETURN_ACCEPTED;

      case "DECLINED":
        return DisplayOrderStatus.RETURN_DECLINED;

      case "RETURN_SHIPPED":
        return DisplayOrderStatus.RETURN_IN_TRANSIT;

      case "RETURN_RECEIVED_FROM_CUSTOMER":
      case "RETURN_REACHED_TO_VENDOR":
      case "REFUND_INIT":
        return DisplayOrderStatus.RETURN_IN_PROGRESS;

      case "RETURN_COMPLETED":
        return DisplayOrderStatus.RETURNED;
    }
  }

  // -------------------------------------------------
  // 2. CANCELLED / REJECTED
  // -------------------------------------------------
  if (
    orderStatus === "CANCELLED_BY_CUSTOMER"

  ) {
    return DisplayOrderStatus.CANCELLED;
  }
  if (
    orderStatus === "REJECTED"

  ) {
    return DisplayOrderStatus.ORDER_REJECTED;
  }

  if (rxApprovalStatus === "REJECTED") {
    return DisplayOrderStatus.REJECTED_BY_PHARMACIST;
  }

  if (vendorApprovalStatus === "DECLINED") {
    return DisplayOrderStatus.REJECTED_BY_VENDOR;
  }

  // -------------------------------------------------
  // 3. PAYMENT STATUS ─ but NOT for COD
  // -------------------------------------------------
  if (paymentStatus) {
    if (paymentStatus === "FAILED")
      return DisplayOrderStatus.PAYMENT_FAILED;

    if (paymentStatus === "UNPAID")
      return DisplayOrderStatus.PAYMENT_PENDING;

    if (paymentStatus === "PAID")
      return DisplayOrderStatus.PAYMENT_COMPLETED;
  }

  // -------------------------------------------------
  // 4. DELIVERY FLOW
  // (only runs when order is NOT in return / cancel paths)
  // -------------------------------------------------
  if (deliveryStatus) {
    if (deliveryStatus === "SHIPPED")
      return DisplayOrderStatus.SHIPPED;

    if (deliveryStatus === "OUT_FOR_DELIVERY")
      return DisplayOrderStatus.OUT_FOR_DELIVERY;

    if (deliveryStatus === "DELIVERED")
      return DisplayOrderStatus.DELIVERED;
  }

  // -------------------------------------------------
  // 5. RX APPROVAL FLOW
  // -------------------------------------------------
  if (rxApprovalStatus) {
    if (rxApprovalStatus === "PENDING")
      return DisplayOrderStatus.AWAITING_PRESCRIPTION_APPROVAL;
  }

  // -------------------------------------------------
  // 6. VENDOR APPROVAL FLOW
  // -------------------------------------------------
  if (vendorApprovalStatus) {
    if (vendorApprovalStatus === "PENDING")
      return DisplayOrderStatus.AWAITING_VENDOR_CONFIRMATION;

    if (vendorApprovalStatus === "ACCEPTED")
      return DisplayOrderStatus.ORDER_CONFIRMED;
  }

  // -------------------------------------------------
  // 7. DEFAULT
  // -------------------------------------------------
  return DisplayOrderStatus.PROCESSING;
}

