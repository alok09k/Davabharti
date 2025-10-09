import { createAsyncThunk } from '@reduxjs/toolkit';
import { addToCartApi, fetchCartApi, deleteCartItemApi } from './cartApi';
import type { AddToCartPayload, Cart } from './types';

export const fetchCart = createAsyncThunk<Cart[], void, { rejectValue: string }>(
  'cart/fetchCart',
  async (_, thunkAPI) => {
    try {
      return await fetchCartApi();
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err?.response?.data?.message ?? 'Failed to load cart');
    }
  }
);

export const addToCart = createAsyncThunk<string, AddToCartPayload, { rejectValue: string }>(
  'cart/addToCart',
  async (payload, thunkAPI) => {
    try {
      return await addToCartApi(payload);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err?.response?.data?.message ?? 'Failed to add to cart');
    }
  }
);

export const deleteCartItem = createAsyncThunk<string, string, { rejectValue: string }>(
  'cart/deleteCartItem',
  async (id, thunkAPI) => {
    try {
      await deleteCartItemApi(id);
      return id;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err?.response?.data?.message ?? 'Failed to delete item');
    }
  }
);
