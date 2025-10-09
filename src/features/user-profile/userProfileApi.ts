import api from '@/lib/axios';
import { ENDPOINTS } from '@/constants/endpoints';
import type {
  UserProfileResponse,
  UserProfile,
  UpdateUserProfilePayload,
  AddressResponse,
  CreateAddressPayload,
  Address,
} from './types';

// ✅ Fetch user profile
export const fetchUserProfileApi = async (): Promise<UserProfile> => {
  const { data } = await api.get<UserProfileResponse>(ENDPOINTS.CUSTOMER.PROFILE);
  return data.data.user;
};

// ✅ Update user profile
export const updateUserProfileApi = async (
  payload: UpdateUserProfilePayload
): Promise<UserProfile> => {
  const { data } = await api.patch<UserProfileResponse>(
    ENDPOINTS.CUSTOMER.PROFILE,
    payload
  );
  return data.data.user;
};

// ✅ Create address
export const createAddressApi = async (
  payload: CreateAddressPayload
): Promise<Address> => {
  const { data } = await api.post<AddressResponse>(
    ENDPOINTS.CUSTOMER.ADDRESS,
    payload
  );
  return data.data.address;
};

// ✅ Update address
export const updateAddressApi = async (
  id: string,
  payload: CreateAddressPayload
): Promise<Address> => {
  const { data } = await api.patch<AddressResponse>(
    ENDPOINTS.CUSTOMER.ADDRESS_DETAIL(id),
    payload
  );
  return data.data.address;
};
