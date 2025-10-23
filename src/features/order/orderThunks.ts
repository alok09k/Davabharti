// import { createAsyncThunk } from '@reduxjs/toolkit';
// import {
//   createOrderApi,
//   fetchOrdersApi,
//   fetchOrderDetailApi,
// } from './orderApi';
// import type {
//   CreateOrderPayload,
//   OrderSummary,
//   OrderDetail,
// } from './types';

// // ✅ Create order
// export const createOrder = createAsyncThunk<
//   string,
//   CreateOrderPayload,
//   { rejectValue: string }
// >('order/createOrder', async (payload, thunkAPI) => {
//   try {
//     return await createOrderApi(payload);
//   } catch (err: any) {
//     return thunkAPI.rejectWithValue(
//       err?.response?.data?.message ?? 'Failed to create order'
//     );
//   }
// });

// // ✅ Fetch all customer orders
// export const fetchOrders = createAsyncThunk<
//   OrderSummary[],
//   void,
//   { rejectValue: string }
// >('order/fetchOrders', async (_, thunkAPI) => {
//   try {
//     return await fetchOrdersApi();
//   } catch (err: any) {
//     return thunkAPI.rejectWithValue(
//       err?.response?.data?.message ?? 'Failed to fetch orders'
//     );
//   }
// });

// // ✅ Fetch single order detail
// export const fetchOrderDetail = createAsyncThunk<
//   OrderDetail,
//   string,
//   { rejectValue: string }
// >('order/fetchOrderDetail', async (id, thunkAPI) => {
//   try {
//     return await fetchOrderDetailApi(id);
//   } catch (err: any) {
//     return thunkAPI.rejectWithValue(
//       err?.response?.data?.message ?? 'Failed to fetch order details'
//     );
//   }
// });
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  createProductOrderApi,
  createPrescriptionOrderApi,
  fetchOrdersApi,
  fetchOrderDetailApi,
  cancelOrderApi,
} from './orderApi';
import type {
  CreateProductOrderPayload,
  CreatePrescriptionOrderPayload,
  OrderSummary,
  OrderDetail,
  CancelOrderPayload,
} from './types';
import { Toast } from '@/components/ui/toast';

// ✅ Create product order
// export const createProductOrder = createAsyncThunk<
//   string,
//   CreateProductOrderPayload,
//   { rejectValue: string }
// >('order/createProductOrder', async (payload, thunkAPI) => {
//   try {
//     return await createProductOrderApi(payload);
//   } catch (err: any) {
//     return thunkAPI.rejectWithValue(
//       err?.response?.data?.message ?? 'Failed to create product order'
//     );
//   }
// });
export const createProductOrder = createAsyncThunk<
  { orderId: string; message: string },
  CreateProductOrderPayload,
  { rejectValue: string }
>('order/createProductOrder', async (payload, thunkAPI) => {
  try {

    const { orderId, message } = await createProductOrderApi(payload);

    // ❌ If backend doesn’t return valid orderId → treat as failure
    if (!orderId) {
      if (payload.paymentMethod === 'ONLINE') {
        window.location.href = '/payment/failed';
      }
      return thunkAPI.rejectWithValue('Order failed to create');
    }

    // ✅ COD → return without redirection (handled in PreviewPage)
    if (payload.paymentMethod === 'COD') {
      return { orderId, message };
    }

    // ✅ ONLINE → success redirect
    window.location.href = `/payment/success?status=success&orderId=${orderId}`;
    return { orderId, message };

  } catch (err: any) {
    const errorMsg = err?.response?.data?.message ?? 'Failed to create product order';
    // Only redirect to failed if it was an online payment
    if (payload.paymentMethod === 'ONLINE') {
      window.location.href = '/payment/failed';
    }
    return thunkAPI.rejectWithValue(errorMsg);
  }
});


// ✅ Create prescription order
export const createPrescriptionOrder = createAsyncThunk<
  string,
  CreatePrescriptionOrderPayload,
  { rejectValue: string }
>('order/createPrescriptionOrder', async (payload, thunkAPI) => {
  try {
    return await createPrescriptionOrderApi(payload);
  } catch (err: any) {
    return thunkAPI.rejectWithValue(
      err?.response?.data?.message ?? 'Failed to create prescription order'
    );
  }
});

// ✅ Fetch all orders
export const fetchOrders = createAsyncThunk<OrderSummary[], void, { rejectValue: string }>(
  'order/fetchOrders',
  async (_, thunkAPI) => {
    try {
      return await fetchOrdersApi();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err?.response?.data?.message ?? 'Failed to fetch orders');
    }
  }
);

// ✅ Fetch single order detail
export const fetchOrderDetail = createAsyncThunk<OrderDetail, string, { rejectValue: string }>(
  'order/fetchOrderDetail',
  async (id, thunkAPI) => {
    try {
      return await fetchOrderDetailApi(id);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message ?? 'Failed to fetch order details'
      );
    }
  }
);

export const cancelOrder = createAsyncThunk<CancelOrderPayload, { rejectValue: string }>(
  'order/cancelOrder',
  async ({ orderId, reasonOfCancel }, thunkAPI) => {
    try {
      return await cancelOrderApi(orderId, reasonOfCancel);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message ?? 'Failed to cancel order'
      );
    }
  }
);
