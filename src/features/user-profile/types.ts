// export interface Address {
//   id?: string;
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
//   is_default: boolean;
//   created_at?: string;
//   updated_at?: string;
//   tag?:string
// }

// // ✅ User profile type
// export interface UserProfile {
//   id?: string;
//   name: string;
//   email: string;
//   phone_number: string;
//   dob: string;
//   gender: string;
//   device_type: string;
//   addresses: Address[];
//   is_profile_complete: boolean;
//   missing: string[];
// }

// // ✅ Response structure for user profile API
// export interface UserProfileResponse {
//   data: { user: UserProfile };
//   status: string;
//   message: string;
//   errors: any;
// }

// // ✅ Payload for updating user profile
// export interface UpdateUserProfilePayload {
//   name?: string;
//   email?: string;
//   phone_number?: string;
//   gender?: string;
//   dob?: string;
//   device_type?: string;
// }

// // ✅ Address request payload
// export interface CreateAddressPayload {
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
//   is_default: boolean;
// }

// // ✅ Address response structure
// export interface AddressResponse {
//   data: { address: Address };
//   status: string;
//   message: string;
//   errors: any;
// }
// ✅ Address
// export interface Address {
//   id?: string;
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
//   is_default: boolean;
//   created_at?: string;
//   updated_at?: string;
//   tag?: string;
// }

// // ✅ Family Member
// export interface FamilyMember {
//   id?: string;
//   userId?: string;
//   name: string;
//   relationship: 'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'OTHER';
//   dob: string;
//   gender: 'MALE' | 'FEMALE' | 'OTHER';
//   isDeleted?: boolean;
// }

// // ✅ Prescription
// export interface Prescription {
//   imageUrl: string;
//   uploadedAt: string;
// }

// // ✅ User Profile
// export interface UserProfile {
//   id?: string;
//   name: string;
//   email: string;
//   phone_number: string;
//   dob: string;
//   gender: string;
//   device_type: string;
//   addresses: Address[];
//   familyMembers?: FamilyMember[];
//   is_profile_complete: boolean;
//   missing: string[];
// }

// // ✅ API Responses
// export interface UserProfileResponse {
//   data: { user: UserProfile };
//   status: string;
//   message: string;
//   errors: any;
// }

// // ✅ Family API responses
// export interface FamilyMembersResponse {
//   data: { members: FamilyMember[] };
//   status: string;
//   message: string;
//   errors: any;
// }

// export interface FamilyMemberResponse {
//   data: { member: FamilyMember };
//   status: string;
//   message: string;
//   errors: any;
// }

// // ✅ Prescriptions response
// export interface PrescriptionsResponse {
//   data: Prescription[];
//   status: string;
//   message: string;
//   errors: any;
// }

// // ✅ Payloads
// export interface UpdateUserProfilePayload {
//   name?: string;
//   email?: string;
//   phone_number?: string;
//   gender?: string;
//   dob?: string;
//   device_type?: string;
// }

// export interface CreateAddressPayload {
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
//   is_default: boolean;
// }

// export interface CreateFamilyMemberPayload {
//   name: string;
//   relationship: 'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'OTHER';
//   dob: string;
//   gender: 'MALE' | 'FEMALE' | 'OTHER';
// }

// export interface AddressResponse {
//   data: { address: Address };
//   status: string;
//   message: string;
//   errors: any;
// }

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
  tag?: string;
}

// Relationship Types
export type FrontendRelationship = 'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'OTHER';
export type BackendRelationship = 'SELF' | 'SPOUSE' | 'CHILD' | 'PARENT' | 'SIBLING' | 'OTHER';

// ✅ Family Member
export interface FamilyMember {
  id?: string;
  userId?: string;
  name: string;
  relationship: FrontendRelationship;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  isDeleted?: boolean;
}

// Backend Family Member (for API responses that might use backend values)
export interface BackendFamilyMember {
  id?: string;
  userId?: string;
  name: string;
  relationship: BackendRelationship;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  isDeleted?: boolean;
}

// ✅ Prescription
export interface Prescription {
  imageUrl: string;
  uploadedAt: string;
}

// ✅ User Profile
export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  phone_number: string;
  dob: string;
  gender: string;
  device_type: string;
  addresses: Address[];
  familyMembers?: FamilyMember[];
  is_profile_complete: boolean;
  missing: string[];
}

// ✅ API Responses
export interface UserProfileResponse {
  data: { user: UserProfile };
  status: string;
  message: string;
  errors: any;
}

// ✅ Family API responses
export interface FamilyMembersResponse {
  data: { members: FamilyMember[] };
  status: string;
  message: string;
  errors: any;
}

export interface FamilyMemberResponse {
  data: { member: FamilyMember };
  status: string;
  message: string;
  errors: any;
}

// Backend Family API responses (for raw API responses)
export interface BackendFamilyMembersResponse {
  data: { members: BackendFamilyMember[] };
  status: string;
  message: string;
  errors: any;
}

export interface BackendFamilyMemberResponse {
  data: { member: BackendFamilyMember };
  status: string;
  message: string;
  errors: any;
}

// ✅ Prescriptions response
export interface PrescriptionsResponse {
  data: Prescription[];
  status: string;
  message: string;
  errors: any;
}

// ✅ Payloads
export interface UpdateUserProfilePayload {
  name?: string;
  email?: string;
  phone_number?: string;
  gender?: string;
  dob?: string;
  device_type?: string;
}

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

export interface CreateFamilyMemberPayload {
  name: string;
  relationship: FrontendRelationship;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
}

// Backend payload for API calls
export interface BackendCreateFamilyMemberPayload {
  name: string;
  relationship: BackendRelationship;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
}

export interface AddressResponse {
  data: { address: Address };
  status: string;
  message: string;
  errors: any;
}

// Relationship mapping types
export interface RelationshipMapping {
  frontendToBackend: Record<FrontendRelationship, BackendRelationship>;
  backendToFrontend: Record<BackendRelationship, FrontendRelationship>;
  displayNames: Record<FrontendRelationship | BackendRelationship, string>;
}
