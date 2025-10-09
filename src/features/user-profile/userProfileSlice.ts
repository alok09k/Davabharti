import { createSlice } from '@reduxjs/toolkit';
import {
  fetchUserProfile,
  updateUserProfile,
  createAddress,
  updateAddress,
} from './userProfileThunks';
import type { UserProfile, Address } from './types';

interface UserProfileState {
  user?: UserProfile | null;
  loading: boolean;
  error?: string;
  successMessage?: string;
}

const initialState: UserProfileState = {
  user: null,
  loading: false,
  error: undefined,
  successMessage: undefined,
};

const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState,
  reducers: {
    clearUserProfile: (state) => {
      state.user = null;
      state.error = undefined;
      state.successMessage = undefined;
    },
    clearError: (state) => {
      state.error = undefined;
    },
    clearSuccess: (state) => {
      state.successMessage = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Fetch profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load profile';
      })

      // ✅ Update profile
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = undefined;
        state.successMessage = undefined;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.successMessage = 'User profile updated successfully';
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to update profile';
      })

      // ✅ Create address
      .addCase(createAddress.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(createAddress.fulfilled, (state, action) => {
        state.loading = false;
        if (state.user) {
          state.user.addresses = [...state.user.addresses, action.payload];
        }
        state.successMessage = 'Address created successfully';
      })
      .addCase(createAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to create address';
      })

      // ✅ Update address
      .addCase(updateAddress.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateAddress.fulfilled, (state, action) => {
        state.loading = false;
        if (state.user?.addresses) {
          const index = state.user.addresses.findIndex(
            (addr) => addr.id === action.payload.id
          );
          if (index !== -1) {
            state.user.addresses[index] = action.payload;
          }
        }
        state.successMessage = 'Address updated successfully';
      })
      .addCase(updateAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to update address';
      });
  },
});

export const { clearUserProfile, clearError, clearSuccess } = userProfileSlice.actions;
export default userProfileSlice.reducer;
