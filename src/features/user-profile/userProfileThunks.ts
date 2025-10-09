import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUserProfileApi, updateUserProfileApi } from './UserProfileApi';
import type { UserProfile, UpdateUserProfilePayload } from './types';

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
