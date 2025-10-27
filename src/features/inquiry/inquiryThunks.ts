import { createAsyncThunk } from '@reduxjs/toolkit';
import { createInquiryApi } from './inquiryApi';
import type { CreateInquiryPayload, Inquiry } from './types';
import { Toast } from '@/components/ui/toast';

// ✅ Create inquiry thunk
export const createInquiry = createAsyncThunk<
  Inquiry,
  CreateInquiryPayload,
  { rejectValue: string }
>('inquiry/createInquiry', async (payload, thunkAPI) => {
  try {
    Toast('Inquiry created successfully');
    return await createInquiryApi(payload);
    
  } catch (err: any) {
    return thunkAPI.rejectWithValue(err?.response?.data?.message ?? 'Failed to create inquiry');
  }
});
