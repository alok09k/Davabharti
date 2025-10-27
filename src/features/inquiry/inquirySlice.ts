import { createSlice } from '@reduxjs/toolkit';
import { createInquiry } from './inquiryThunks';
import type { Inquiry } from './types';
import { Toast } from '@/components/ui/toast';

interface InquiryState {
  inquiries: Inquiry[];
  loading: boolean;
  error?: string;
  successMessage?: string;
}

const initialState: InquiryState = {
  inquiries: [],
  loading: false,
};

const inquirySlice = createSlice({
  name: 'inquiry',
  initialState,
  reducers: {
    clearInquiryState: (state) => {
      state.error = undefined;
      state.successMessage = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Create Inquiry
      .addCase(createInquiry.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(createInquiry.fulfilled, (state, action) => {
        state.loading = false;
        state.inquiries.unshift(action.payload);
        state.successMessage = 'Inquiry created successfully';
        Toast('Inquiry created successfully');
      })
      .addCase(createInquiry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to create inquiry';
        Toast(state.error);
      });
  },
});

export const { clearInquiryState } = inquirySlice.actions;
export default inquirySlice.reducer;
