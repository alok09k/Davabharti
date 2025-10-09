export interface Address {
  id?: string;
  name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2?: string;
  city_district: string;
  pincode: string;
  state: string;
  is_default: boolean;
  created_at?: string;
  updated_at?: string;
  tag?:string
}

// ✅ User profile type
export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  phone_number: string;
  dob: string;
  gender: string;
  device_type: string;
  addresses: Address[];
  is_profile_complete: boolean;
  missing: string[];
}

// ✅ Response structure for user profile API
export interface UserProfileResponse {
  data: { user: UserProfile };
  status: string;
  message: string;
  errors: any;
}

// ✅ Payload for updating user profile
export interface UpdateUserProfilePayload {
  name?: string;
  email?: string;
  phone_number?: string;
  gender?: string;
  dob?: string;
  device_type?: string;
}

// ✅ Address request payload
export interface CreateAddressPayload {
  name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2?: string;
  city_district: string;
  pincode: string;
  state: string;
  is_default: boolean;
}

// ✅ Address response structure
export interface AddressResponse {
  data: { address: Address };
  status: string;
  message: string;
  errors: any;
}
