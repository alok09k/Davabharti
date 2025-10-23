// import api from '@/lib/axios';
// import { ENDPOINTS } from '@/constants/endpoints';
// import type {
//   CreateOrderPayload,
//   CreateOrderResponse,
//   OrderListResponse,
//   OrderDetailResponse,
//   OrderSummary,
//   OrderDetail,
// } from './types';

// // ✅ Create new order
// export const createOrderApi = async (
//   payload: CreateOrderPayload
// ): Promise<string> => {
//   const { data } = await api.post<CreateOrderResponse>(ENDPOINTS.ORDER.BASE, payload);
//   return data.message; // "Order created successfully" (once backend is ready)
// };

// // ✅ Get customer’s all orders
// export const fetchOrdersApi = async (): Promise<OrderSummary[]> => {
//   const { data } = await api.get<OrderListResponse>(ENDPOINTS.ORDER.BASE);
//   return data.data.orders;
// };

// // ✅ Get single order details
// export const fetchOrderDetailApi = async (id: string): Promise<OrderDetail> => {
//   const { data } = await api.get<OrderDetailResponse>(ENDPOINTS.ORDER.DETAIL(id));
//   return data.data;
// };
import api from '@/lib/axios';
import { ENDPOINTS } from '@/constants/endpoints';
import type {
  CreateProductOrderPayload,
  CreatePrescriptionOrderPayload,
  CreateOrderResponse,
  OrderListResponse,
  OrderDetailResponse,
  OrderSummary,
  OrderDetail,
  OrderCanelPayload,
} from './types';

// ✅ Create product order
// export const createProductOrderApi = async (
//   payload: CreateProductOrderPayload
// ): Promise<string> => {
//   const { data } = await api.post<CreateOrderResponse>(ENDPOINTS.ORDER.CREATE_PRODUCT, payload);
//   return data.message;
// };
export const createProductOrderApi = async (
  payload: CreateProductOrderPayload
): Promise<{ orderId: string; message: string }> => {
  const { data } = await api.post<CreateOrderResponse & { data: { orderId: string } }>(
    ENDPOINTS.ORDER.CREATE_PRODUCT,
    payload
  );
  return { orderId: data.data.orderId, message: data.message };
};

// ✅ Initiate payment
export const initiatePaymentApi = async (orderId: string, returnUrl: string) => {
  const { data } = await api.get(`/payment/initiate?orderId=${orderId}&returnUrl=${returnUrl}`);
  return data; // backend may redirect or send redirect URL
};

// ✅ Create prescription order
export const createPrescriptionOrderApi = async (
  payload: CreatePrescriptionOrderPayload
): Promise<string> => {
  const { data } = await api.post<CreateOrderResponse>(
    ENDPOINTS.ORDER.CREATE_PRESCRIPTION,
    payload
  );
  return data.message;
};

// ✅ Get customer’s all orders
export const fetchOrdersApi = async (): Promise<OrderSummary[]> => {
  const { data } = await api.get<OrderListResponse>(ENDPOINTS.ORDER.BASE);
  return data.data.orders;
};

// ✅ Get single order details
export const fetchOrderDetailApi = async (id: string): Promise<OrderDetail> => {
  const { data } = await api.get<OrderDetailResponse>(ENDPOINTS.ORDER.DETAIL(id));
  return data.data;
};

export const cancelOrderApi = async (orderId: string, reasonOfCancel: string): Promise<OrderCanelPayload> => {
  const { data } = await api.post<OrderDetailResponse>(ENDPOINTS.ORDER.CANCEL(orderId), { reasonOfCancel });
  return data;
};
