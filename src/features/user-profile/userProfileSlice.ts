// import { createSlice } from '@reduxjs/toolkit';
// import {
//   fetchUserProfile,
//   updateUserProfile,
//   createAddress,
//   updateAddress,
// } from './userProfileThunks';
// import type { UserProfile, Address } from './types';

// interface UserProfileState {
//   user?: UserProfile | null;
//   loading: boolean;
//   error?: string;
//   successMessage?: string;
// }

// const initialState: UserProfileState = {
//   user: null,
//   loading: false,
//   error: undefined,
//   successMessage: undefined,
// };

// const userProfileSlice = createSlice({
//   name: 'userProfile',
//   initialState,
//   reducers: {
//     clearUserProfile: (state) => {
//       state.user = null;
//       state.error = undefined;
//       state.successMessage = undefined;
//     },
//     clearError: (state) => {
//       state.error = undefined;
//     },
//     clearSuccess: (state) => {
//       state.successMessage = undefined;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // ✅ Fetch profile
//       .addCase(fetchUserProfile.pending, (state) => {
//         state.loading = true;
//         state.error = undefined;
//       })
//       .addCase(fetchUserProfile.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(fetchUserProfile.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload ?? 'Failed to load profile';
//       })

//       // ✅ Update profile
//       .addCase(updateUserProfile.pending, (state) => {
//         state.loading = true;
//         state.error = undefined;
//         state.successMessage = undefined;
//       })
//       .addCase(updateUserProfile.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.successMessage = 'User profile updated successfully';
//       })
//       .addCase(updateUserProfile.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload ?? 'Failed to update profile';
//       })

//       // ✅ Create address
//       .addCase(createAddress.pending, (state) => {
//         state.loading = true;
//         state.error = undefined;
//       })
//       .addCase(createAddress.fulfilled, (state, action) => {
//         state.loading = false;
//         if (state.user) {
//           state.user.addresses = [...state.user.addresses, action.payload];
//         }
//         state.successMessage = 'Address created successfully';
//       })
//       .addCase(createAddress.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload ?? 'Failed to create address';
//       })

//       // ✅ Update address
//       .addCase(updateAddress.pending, (state) => {
//         state.loading = true;
//         state.error = undefined;
//       })
//       .addCase(updateAddress.fulfilled, (state, action) => {
//         state.loading = false;
//         if (state.user?.addresses) {
//           const index = state.user.addresses.findIndex(
//             (addr) => addr.id === action.payload.id
//           );
//           if (index !== -1) {
//             state.user.addresses[index] = action.payload;
//           }
//         }
//         state.successMessage = 'Address updated successfully';
//       })
//       .addCase(updateAddress.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload ?? 'Failed to update address';
//       });
//   },
// });

// export const { clearUserProfile, clearError, clearSuccess } = userProfileSlice.actions;
// export default userProfileSlice.reducer;

// import { createSlice } from '@reduxjs/toolkit';
// import {
//   fetchUserProfile,
//   updateUserProfile,
//   createAddress,
//   updateAddress,
//   fetchFamilyMembers,
//   createFamilyMember,
//   updateFamilyMember,
//   deleteFamilyMember,
//   fetchPrescriptions,
// } from './userProfileThunks';
// import type { UserProfile, Address, FamilyMember, Prescription } from './types';

// interface UserProfileState {
//   user?: UserProfile | null;
//   familyMembers: FamilyMember[];
//   prescriptions: Prescription[];
//   loading: boolean;
//   error?: string;
//   successMessage?: string;
// }

// const initialState: UserProfileState = {
//   user: null,
//   familyMembers: [],
//   prescriptions: [],
//   loading: false,
// };

// const userProfileSlice = createSlice({
//   name: 'userProfile',
//   initialState,
//   reducers: {
//     clearUserProfile: (state) => {
//       state.user = null;
//       state.familyMembers = [];
//       state.prescriptions = [];
//       state.error = undefined;
//       state.successMessage = undefined;
//     },
//     clearError: (state) => {
//       state.error = undefined;
//     },
//     clearSuccess: (state) => {
//       state.successMessage = undefined;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // ✅ Profile
//       .addCase(fetchUserProfile.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchUserProfile.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(fetchUserProfile.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ✅ Address
//       .addCase(createAddress.fulfilled, (state, action) => {
//         if (state.user) state.user.addresses.push(action.payload);
//         state.successMessage = 'Address created successfully';
//       })
//       .addCase(updateAddress.fulfilled, (state, action) => {
//         const idx = state.user?.addresses.findIndex(a => a.id === action.payload.id);
//         if (idx !== undefined && idx >= 0 && state.user)
//           state.user.addresses[idx] = action.payload;
//         state.successMessage = 'Address updated successfully';
//       })

//       // ✅ Family Members
//       .addCase(fetchFamilyMembers.fulfilled, (state, action) => {
//         state.familyMembers = action.payload;
//       })
//       .addCase(createFamilyMember.fulfilled, (state, action) => {
//         state.familyMembers.push(action.payload);
//         state.successMessage = 'Family member added';
//       })
//       .addCase(updateFamilyMember.fulfilled, (state, action) => {
//         const idx = state.familyMembers.findIndex(m => m.id === action.payload.id);
//         if (idx !== -1) state.familyMembers[idx] = action.payload;
//         state.successMessage = 'Family member updated';
//       })
//       .addCase(deleteFamilyMember.fulfilled, (state, action) => {
//         state.familyMembers = state.familyMembers.filter(m => m.id !== action.meta.arg);
//         state.successMessage = 'Family member deleted';
//       })

//       // ✅ Prescriptions
//       .addCase(fetchPrescriptions.fulfilled, (state, action) => {
//         state.prescriptions = action.payload;
//       });
//   },
// });

// export const { clearUserProfile, clearError, clearSuccess } = userProfileSlice.actions;
// export default userProfileSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';
import {
  fetchUserProfile,
  updateUserProfile,
  createAddress,
  updateAddress,
  fetchFamilyMembers,
  createFamilyMember,
  updateFamilyMember,
  deleteFamilyMember,
  fetchPrescriptions,
  deleteAddress
} from './userProfileThunks';
import type { UserProfile, Address, FamilyMember, Prescription } from './types';

interface UserProfileState {
  user?: UserProfile | null;
  familyMembers: FamilyMember[];
  prescriptions: Prescription[];
  selectedAddressForOrder: Address | null;
  selectedFamilyMemberForOrder: string[];
  loading: boolean;
  error?: string;
  successMessage?: string;
}

const initialState: UserProfileState = {
  user: null,
  familyMembers: [],
  prescriptions: [],
  selectedAddressForOrder: null,
  selectedFamilyMemberForOrder: [],
  loading: false,
};

const userProfileSlice = createSlice({
  name: 'userProfile',
  initialState,
  reducers: {
    clearUserProfile: (state) => {
      state.user = null;
      state.familyMembers = [];
      state.prescriptions = [];
      state.selectedAddressForOrder = null;
      state.error = undefined;
      state.successMessage = undefined;
    },
    clearError: (state) => {
      state.error = undefined;
    },
    clearSuccess: (state) => {
      state.successMessage = undefined;
    },
    setSelectedAddressForOrder: (state, action) => {
      state.selectedAddressForOrder = action.payload;
    },
    setSelectedFamilyMemberForOrder: (state, action) => {
      state.selectedFamilyMemberForOrder = action.payload;
    },
    clearSelectedAddressForOrder: (state) => {
      state.selectedAddressForOrder = null;
    },
    clearSelectedFamilyMemberForOrder: (state) => {
      state.selectedFamilyMemberForOrder = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Fetch User Profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        if (action.payload.addresses && action.payload.addresses.length > 0) {
          const defaultAddress = action.payload.addresses.find((addr) => addr.is_default);
          state.selectedAddressForOrder = defaultAddress || action.payload.addresses[0];
        }
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load profile';
        toast.error('Failed to load profile');
      })
      .addCase(fetchFamilyMembers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFamilyMembers.fulfilled, (state, action) => {
        state.loading = false;
        state.familyMembers = action.payload ?? []; // ✅ finally sets your patient list
      })
      .addCase(fetchFamilyMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch family members';
      })


      // ✅ Update User Profile
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.successMessage = 'User profile updated successfully';
        toast.success('Profile updated successfully');
      })
    .addCase(updateUserProfile.rejected, (state, action) => {
      state.loading = false;

      // ✅ Smart error extraction
      const payload = action.payload as any;
      const backendMessage = payload
      state.error = backendMessage;
      toast.error(backendMessage);
    })

    // ✅ Create Address
    .addCase(createAddress.fulfilled, (state, action) => {
      state.loading = false;
      if (state.user) state.user.addresses.push(action.payload);
      state.successMessage = 'Address created successfully';
      toast.success('Address added successfully');
      if (state.user && state.user.addresses.length === 1) {
        state.selectedAddressForOrder = action.payload;
      }
    })
    .addCase(createAddress.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to create address';
      toast.error('Failed to add address');
    })

    // ✅ Update Address
    .addCase(updateAddress.fulfilled, (state, action) => {
      state.loading = false;
      const idx = state.user?.addresses.findIndex((a) => a.id === action.payload.id);
      if (idx !== undefined && idx >= 0 && state.user) state.user.addresses[idx] = action.payload;
      state.successMessage = 'Address updated successfully';
      toast.success('Address updated successfully');
      if (state.selectedAddressForOrder?.id === action.payload.id) {
        state.selectedAddressForOrder = action.payload;
      }
    })
    .addCase(updateAddress.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to update address';
      toast.error('Failed to update address');
    })

    .addCase(deleteAddress.fulfilled, (state, action) => {
      if (state.user?.addresses) {
        state.user.addresses = state.user.addresses.filter(
          (address) => address.id !== action.payload
        );
      }
      toast.success('Address deleted successfully');
    })
    .addCase(deleteAddress.rejected, (state, action) => {
      state.error = action.payload ?? 'Failed to delete address';
      toast.error(state.error);
    })


    // ✅ Create Family Member
    .addCase(createFamilyMember.fulfilled, (state, action) => {
      state.loading = false;
      state.familyMembers.push(action.payload);
      state.successMessage = 'Family member added successfully';
      toast.success('Family member added successfully');
    })
    .addCase(createFamilyMember.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to create family member';
      toast.error('Failed to add family member');
    })

    // ✅ Update Family Member
    .addCase(updateFamilyMember.fulfilled, (state, action) => {
      state.loading = false;
      const idx = state.familyMembers.findIndex((m) => m.id === action.payload.id);
      if (idx !== -1) state.familyMembers[idx] = action.payload;
      state.successMessage = 'Family member updated successfully';
      toast.success('Family member updated successfully');
    })
    .addCase(updateFamilyMember.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to update family member';
      toast.error('Failed to update family member');
    })

    // ✅ Delete Family Member
    .addCase(deleteFamilyMember.fulfilled, (state, action) => {
      state.loading = false;
      state.familyMembers = state.familyMembers.filter((m) => m.id !== action.meta.arg);
      state.successMessage = 'Family member deleted successfully';
      toast.success('Family member deleted successfully');
    })
    .addCase(deleteFamilyMember.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to delete family member';
      toast.error('Failed to delete family member');
    })

    // ✅ Fetch Prescriptions
    .addCase(fetchPrescriptions.fulfilled, (state, action) => {
      state.loading = false;
      state.prescriptions = action.payload;
    })
    .addCase(fetchPrescriptions.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? 'Failed to fetch prescriptions';
      toast.error('Failed to fetch prescriptions');
    });
},
});

export const {
  clearUserProfile,
  clearError,
  clearSuccess,
  setSelectedAddressForOrder,
  setSelectedFamilyMemberForOrder,
  clearSelectedAddressForOrder,
  clearSelectedFamilyMemberForOrder,
} = userProfileSlice.actions;

export default userProfileSlice.reducer;
