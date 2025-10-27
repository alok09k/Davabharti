

import api from '@/lib/axios';
import { ENDPOINTS } from '@/constants/endpoints';
import type { CreateInquiryPayload, Inquiry, InquiryResponse } from './types';

// ✅ Create Inquiry
export const createInquiryApi = async (payload: CreateInquiryPayload): Promise<Inquiry> => {
  const { data } = await api.post<InquiryResponse>('/inquiry/query', payload);
  return data.data.query.inquiry;
};
