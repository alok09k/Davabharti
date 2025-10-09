import api from '@/lib/axios';
import { ENDPOINTS } from '@/constants/endpoints';
import type {
  CreateOrderPayload,
  CreateOrderResponse,
  OrderListResponse,
  OrderDetailResponse,
  OrderSummary,
  OrderDetail,
} from './types';

// ✅ Create new order
export const createOrderApi = async (
  payload: CreateOrderPayload
): Promise<string> => {
  const { data } = await api.post<CreateOrderResponse>(ENDPOINTS.ORDER.BASE, payload);
  return data.message; // "Order created successfully" (once backend is ready)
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
