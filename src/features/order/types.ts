// // ✅ Delivery address inside an order
// export interface DeliveryAddress {
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
// }

// // ✅ Order item
// export interface OrderItem {
//   medicineId: string;
//   quantity: number;
//   mrpAtOrder: number;
//   salePriceAtOrder: number;
// }

// // ✅ Order creation payload
// export interface CreateOrderPayload {
//   orderType: 'PRODUCT' | 'SERVICE';
//   deliveryDate: string; // ISO string
//   deliveryAddress: DeliveryAddress;
//   discountAmount?: number;
//   items: OrderItem[];
//   prescription?: string[];
// }

// // ✅ Order summary (returned in GET /order/customer)
// export interface OrderSummary {
//   id: string;
//   order_number?: string;
//   order_status?: string;
//   total_amount?: number;
//   created_at?: string;
// }

// // ✅ Detailed order (GET /order/:id)
// export interface OrderDetail extends OrderSummary {
//   deliveryAddress: DeliveryAddress;
//   items: OrderItem[];
//   discountAmount?: number;
//   prescription?: string[];
// }

// // ✅ API responses
// export interface CreateOrderResponse {
//   data: Record<string, never>; // backend returns {}
//   status: string;
//   message: string;
//   errors: any;
// }

// export interface OrderListResponse {
//   data: {
//     total_count: number;
//     orders: OrderSummary[];
//   };
//   status: string;
//   message: string;
//   errors: any;
// }

// export interface OrderDetailResponse {
//   data: OrderDetail;
//   status: string;
//   message: string;
//   errors: any;
// }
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
  orderId: string;
  reasonOfCancel: string;
  message: string;
  error: any;
}
