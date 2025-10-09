import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  createOrderApi,
  fetchOrdersApi,
  fetchOrderDetailApi,
} from './orderApi';
import type {
  CreateOrderPayload,
  OrderSummary,
  OrderDetail,
} from './types';

// ✅ Create order
export const createOrder = createAsyncThunk<
  string,
  CreateOrderPayload,
  { rejectValue: string }
>('order/createOrder', async (payload, thunkAPI) => {
  try {
    return await createOrderApi(payload);
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err?.response?.data?.message ?? 'Failed to create order'
    );
  }
});

// ✅ Fetch all customer orders
export const fetchOrders = createAsyncThunk<
  OrderSummary[],
  void,
  { rejectValue: string }
>('order/fetchOrders', async (_, thunkAPI) => {
  try {
    return await fetchOrdersApi();
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err?.response?.data?.message ?? 'Failed to fetch orders'
    );
  }
});

// ✅ Fetch single order detail
export const fetchOrderDetail = createAsyncThunk<
  OrderDetail,
  string,
  { rejectValue: string }
>('order/fetchOrderDetail', async (id, thunkAPI) => {
  try {
    return await fetchOrderDetailApi(id);
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err?.response?.data?.message ?? 'Failed to fetch order details'
    );
  }
});
