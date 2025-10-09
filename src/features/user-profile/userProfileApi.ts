import api from '@/lib/axios';
import { ENDPOINTS } from '@/constants/endpoints';
import type { UserProfileResponse, UpdateUserProfilePayload, UserProfile } from './types';

// ✅ Fetch user profile
export const fetchUserProfileApi = async (): Promise<UserProfile> => {
  const { data } = await api.get<UserProfileResponse>(ENDPOINTS.CUSTOMER.PROFILE);
  return data.user;
};

// ✅ Update user profile
export const updateUserProfileApi = async (
  payload: UpdateUserProfilePayload
): Promise<UserProfile> => {
  const { data } = await api.patch<UserProfileResponse>(ENDPOINTS.CUSTOMER.PROFILE, payload);
  return data.user;
};
