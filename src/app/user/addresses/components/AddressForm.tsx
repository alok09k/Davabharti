// 'use client';
// import { useForm } from 'react-hook-form';
// import { createAddress } from '@/features/user-profile/userProfileThunks';
// import { useAppDispatch } from '@/store/hooks';

// export interface AddressFormValues {
//   name: string;
//   phone_number: string;
//   address_line_1: string;
//   address_line_2?: string;
//   city_district: string;
//   pincode: string;
//   state: string;
//   is_default: boolean;
//   tag?: string;
// }
// // add update address dispatch and map the previous value in
// export default function AddressForm({
//   onSubmit,
// }: {
//   onSubmit?: (data: AddressFormValues) => void;
// }) {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<AddressFormValues>();

//   const dispatch = useAppDispatch();

//   const handleFormSubmit = (data: AddressFormValues) => {
//     dispatch(createAddress(data));
//     if (onSubmit) onSubmit(data);
//     reset();
//   };

//   return (
//     <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 text-start">
//       {/* 🧾 Name & Phone */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm text-gray-700">Full Name *</label>
//           <input
//             {...register('name', { required: 'Name is required' })}
//             className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//             placeholder="Enter full name"
//           />
//           {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
//         </div>

//         <div>
//           <label className="text-sm text-gray-700">Phone Number *</label>
//           <input
//             {...register('phone_number', {
//               required: 'Phone number is required',
//               pattern: {
//                 value: /^[0-9]{10}$/,
//                 message: 'Enter a valid 10-digit number',
//               },
//             })}
//             className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//             placeholder="Enter phone number"
//           />
//           {errors.phone_number && (
//             <p className="text-xs text-red-500 mt-1">{errors.phone_number.message}</p>
//           )}
//         </div>
//       </div>

//       {/* 🏠 Address Lines */}
//       <div>
//         <label className="text-sm text-gray-700">Address Line 1 *</label>
//         <input
//           {...register('address_line_1', {
//             required: 'Address line 1 is required',
//           })}
//           className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//           placeholder="Flat / House No. / Street"
//         />
//         {errors.address_line_1 && (
//           <p className="text-xs text-red-500 mt-1">{errors.address_line_1.message}</p>
//         )}
//       </div>

//       <div>
//         <label className="text-sm text-gray-700">Address Line 2 (Optional)</label>
//         <input
//           {...register('address_line_2')}
//           className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//           placeholder="Landmark / Apartment / Area"
//         />
//       </div>

//       {/* 🏙️ City, State, Pincode */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <div>
//           <label className="text-sm text-gray-700">City / District *</label>
//           <input
//             {...register('city_district', {
//               required: 'City / District is required',
//             })}
//             className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//             placeholder="Enter city or district"
//           />
//           {errors.city_district && (
//             <p className="text-xs text-red-500 mt-1">{errors.city_district.message}</p>
//           )}
//         </div>

//         <div>
//           <label className="text-sm text-gray-700">State *</label>
//           <input
//             {...register('state', { required: 'State is required' })}
//             className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//             placeholder="Enter state"
//           />
//           {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
//         </div>

//         <div>
//           <label className="text-sm text-gray-700">Pincode *</label>
//           <input
//             {...register('pincode', {
//               required: 'Pincode is required',
//               pattern: {
//                 value: /^[1-9][0-9]{5}$/,
//                 message: 'Enter a valid 6-digit pincode',
//               },
//             })}
//             className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
//             placeholder="Enter pincode"
//           />
//           {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode.message}</p>}
//         </div>
//       </div>

//       {/* ✅ Default Address Toggle */}
//       <div className="flex items-center gap-2 mt-2">
//         <input
//           type="checkbox"
//           {...register('is_default')}
//           className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
//         />
//         <label className="text-sm text-gray-700">Make this my default address</label>
//       </div>

//       {/* 💾 Submit Button */}
//       <button
//         type="submit"
//         className="w-full mt-4 bg-primary text-white font-medium text-sm py-2.5 rounded-md hover:bg-primary/90 transition cursor-pointer"
//       >
//         Save Address
//       </button>
//     </form>
//   );
// }

//after bug fixed 22-10-25

'use client';
import { useForm } from 'react-hook-form';
import { createAddress, updateAddress } from '@/features/user-profile/userProfileThunks';
import { useAppDispatch } from '@/store/hooks';
import { Address } from '@/features/user-profile/types';

export interface AddressFormValues {
  name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2?: string; // Keep optional
  city_district: string;
  pincode: string;
  state: string;
  is_default: boolean;
  tag?: string;
}

interface AddressFormProps {
  onSubmit?: (data: AddressFormValues) => void;
  initialData?: Address;
  isEditing?: boolean;
}

export default function AddressForm({
  onSubmit,
  initialData,
  isEditing = false,
}: AddressFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormValues>({
    defaultValues: initialData
      ? {
          name: initialData.name,
          phone_number: initialData.phone_number,
          address_line_1: initialData.address_line_1,
          address_line_2: initialData.address_line_2 || '',
          city_district: initialData.city_district,
          pincode: initialData.pincode,
          state: initialData.state,
          is_default: initialData.is_default,
          tag: initialData.tag,
        }
      : {
          is_default: false,
        },
  });

  const dispatch = useAppDispatch();

  const handleFormSubmit = async (data: AddressFormValues) => {
    try {
      // Ensure address_line_2 is undefined if empty string for better API handling
      const submitData = {
        ...data,
        address_line_2: data.address_line_2?.trim() || undefined,
      };

      if (isEditing && initialData?.id) {
        await dispatch(updateAddress({ id: initialData.id, payload: submitData })).unwrap();
      } else {
        await dispatch(createAddress(submitData)).unwrap();
      }

      if (onSubmit) onSubmit(submitData);
      reset();
    } catch (error) {}
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 text-start">
      {/* 🧾 Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-700">Full Name *</label>
          <input
            {...register('name', { required: 'Name is required' })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter full name"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm text-gray-700">Phone Number *</label>
          <input
            {...register('phone_number', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Enter a valid 10-digit number',
              },
            })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter phone number"
          />
          {errors.phone_number && (
            <p className="text-xs text-red-500 mt-1">{errors.phone_number.message}</p>
          )}
        </div>
      </div>

      {/* 🏠 Address Lines */}
      <div>
        <label className="text-sm text-gray-700">Address Line 1 *</label>
        <input
          {...register('address_line_1', {
            required: 'Address line 1 is required',
          })}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
          placeholder="Flat / House No. / Street"
        />
        {errors.address_line_1 && (
          <p className="text-xs text-red-500 mt-1">{errors.address_line_1.message}</p>
        )}
      </div>

      <div>
        <label className="text-sm text-gray-700">Address Line 2 (Optional)</label>
        <input
          {...register('address_line_2')}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
          placeholder="Landmark / Apartment / Area"
        />
        {/* No validation error for optional field */}
      </div>

      {/* 🏙️ City, State, Pincode */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm text-gray-700">City / District *</label>
          <input
            {...register('city_district', {
              required: 'City / District is required',
            })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter city or district"
          />
          {errors.city_district && (
            <p className="text-xs text-red-500 mt-1">{errors.city_district.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm text-gray-700">State *</label>
          <input
            {...register('state', { required: 'State is required' })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter state"
          />
          {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state.message}</p>}
        </div>

        <div>
          <label className="text-sm text-gray-700">Pincode *</label>
          <input
            {...register('pincode', {
              required: 'Pincode is required',
              pattern: {
                value: /^[1-9][0-9]{5}$/,
                message: 'Enter a valid 6-digit pincode',
              },
            })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter pincode"
          />
          {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode.message}</p>}
        </div>
      </div>

      {/* ✅ Default Address Toggle */}
      <div className="flex items-center gap-2 mt-2">
        <input
          type="checkbox"
          {...register('is_default')}
          className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
        />
        <label className="text-sm text-gray-700">Make this my default address</label>
      </div>

      {/* 💾 Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-4 bg-primary text-white font-medium text-sm py-2.5 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
      >
        {isSubmitting ? 'Saving...' : isEditing ? 'Update Address' : 'Save Address'}
      </button>
    </form>
  );
}
