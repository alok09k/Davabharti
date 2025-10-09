import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchUserProfileApi,
  updateUserProfileApi,
  createAddressApi,
  updateAddressApi,
} from './userProfileApi';
import type {
  UserProfile,
  UpdateUserProfilePayload,
  Address,
  CreateAddressPayload,
} from './types';

// ✅ Fetch user profile
export const fetchUserProfile = createAsyncThunk<
  UserProfile,
  void,
  { rejectValue: string }
>('userProfile/fetchUserProfile', async (_, thunkAPI) => {
  try {
    return await fetchUserProfileApi();
  } catch (err: any) {
    const message =
      err?.response?.data?.message ?? err?.message ?? 'Failed to fetch user profile';
    return thunkAPI.rejectWithValue(message);
  }
});

// ✅ Update user profile
export const updateUserProfile = createAsyncThunk<
  UserProfile,
  UpdateUserProfilePayload,
  { rejectValue: string }
>('userProfile/updateUserProfile', async (payload, thunkAPI) => {
  try {
    return await updateUserProfileApi(payload);
  } catch (err: any) {
    const message =
      err?.response?.data?.message ?? err?.message ?? 'Failed to update user profile';
    return thunkAPI.rejectWithValue(message);
  }
});

// ✅ Create address
export const createAddress = createAsyncThunk<
  Address,
  CreateAddressPayload,
  { rejectValue: string }
>('userProfile/createAddress', async (payload, thunkAPI) => {
  try {
    return await createAddressApi(payload);
  } catch (err: any) {
    const message =
      err?.response?.data?.message ?? err?.message ?? 'Failed to create address';
    return thunkAPI.rejectWithValue(message);
  }
});

// ✅ Update address
export const updateAddress = createAsyncThunk<
  Address,
  { id: string; payload: CreateAddressPayload },
  { rejectValue: string }
>('userProfile/updateAddress', async ({ id, payload }, thunkAPI) => {
  try {
    return await updateAddressApi(id, payload);
  } catch (err: any) {
    const message =
      err?.response?.data?.message ?? err?.message ?? 'Failed to update address';
    return thunkAPI.rejectWithValue(message);
  }
});
