export interface Address {
  city: string;
  pin: string;
  state: string;
  district: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  address?: Address;
}

export interface UserProfileResponse {
  message: string;
  user: UserProfile;
}

export interface UpdateUserProfilePayload {
  name?: string;
  email?: string;
  address?: Partial<Address>;
}
