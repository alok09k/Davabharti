
// ✅ Delivery address inside an order
export interface DeliveryAddress {
  name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2?: string;
  city_district: string;
  pincode: string;
  state: string;
}

// ✅ Order item
export interface OrderItem {
  medicineId: string;
  quantity: number;
  mrpAtOrder?: number;
  salePriceAtOrder?: number;
}

// ✅ Create product order payload
export interface CreateProductOrderPayload {
  deliveryDate?: string | null; // can be null
  deliveryAddress: DeliveryAddress;
  discountAmount?: number;
  items: { medicineId: string; quantity: number }[];
  prescription?: string[];
  familyMemberIds?: string[];
  paymentMethod: string;
}

// ✅ Create prescription order payload
export interface CreatePrescriptionOrderPayload {
  deliveryAddress: DeliveryAddress;
  followUpAction: 'callMe' | 'fullOrder';
  prescription: string[];
  familyMemberIds?: string[];
}

// ✅ Common types (same as before)
export interface OrderSummary {
  id: string;
  order_number?: string;
  order_status?: string;
  total_amount?: number;
  created_at?: string;
}

export interface OrderDetail extends OrderSummary {
  deliveryAddress: DeliveryAddress;
  items: OrderItem[];
  discountAmount?: number;
  prescription?: string[];
}

export interface CreateOrderResponse {
  data: Record<string, never>;
  status: string;
  message: string;
  errors: any;
}

export interface OrderListResponse {
  data: {
    total_count: number;
    orders: OrderSummary[];
  };
  status: string;
  message: string;
  errors: any;
}

export interface OrderDetailResponse {
  data: OrderDetail;
  status: string;
  message: string;
  errors: any;
}

export interface CancelOrderPayload {
   reasonOfCancel: string
}

// ✅ Order Return Payload
export interface ReturnOrderPayload {
  orderId: string;
 reasonOfReturn: string;  
  images: string[]; 
}

// ✅ Order Return Response
export interface ReturnOrderResponse {
  success: boolean;
  message: string;
  data: {
    orderId: string;
    returnStatus: string;
    returnedItems: {
      orderLineItemId: string;
      medicineId: string;
      medicineName: string;
      quantity: number;
      pricePerUnit: number;
      refundAmount: number;
    }[];
    totalRefundAmount: number;
  };
}

export interface UploadProofResponse {
  success: boolean;
  url: string;
}