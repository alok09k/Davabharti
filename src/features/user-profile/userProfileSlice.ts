import { createSlice } from '@reduxjs/toolkit';
import { fetchUserProfile, updateUserProfile } from './UserProfileThunks';
import type { UserProfile } from './types';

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
      });
  },
});

export const { clearUserProfile, clearError } = userProfileSlice.actions;
export default userProfileSlice.reducer;
