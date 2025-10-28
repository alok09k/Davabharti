'use client';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { FaUserLarge } from 'react-icons/fa6';
import { fetchUserProfile, updateUserProfile } from '@/features/user-profile/userProfileThunks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getToken } from '@/features/auth/utils/tokenManager';

interface ProfileFormData {
  name: string;
  dob: string;
  email: string;
  phone_number: string;
  gender: string;
}

export default function UserAccountSettings() {
  const dispatch = useAppDispatch();

  const { register, handleSubmit, reset } = useForm<ProfileFormData>({
    defaultValues: {
      name: '',
      dob: '',
      email: '',
      phone_number: '',
      gender: '',
    },
  });

  useEffect(() => {
    const token = getToken(); // ✅ use getToken here
    if (token) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch]);

  const { user } = useAppSelector((state) => state.userProfile);

  // 🧠 Repopulate when user data is loaded
  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        dob: user.dob ? user.dob.split('T')[0] : '', // format for date input
        email: user.email || '',
        phone_number: user.phone_number || '',
        gender: user.gender || '',
      });
    }
  }, [user, reset]);

  const onSubmit = (data: ProfileFormData) => {
    dispatch(updateUserProfile(data));
  };

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-5xl bg-white rounded-md border border-gray-200 p-6 md:p-10 flex flex-col md:flex-row gap-8"
      >
        {/* Left Section */}
        <div className="flex flex-col items-center md:items-start md:w-1/3">
          <FaUserLarge className="w-32 h-32 text-gray-400 border-4 border-white rounded-full shadow-md" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Account Settings</h3>
          <p className="text-sm text-gray-500">Manage your personal details</p>
        </div>

        {/* Right Section */}
        <div className="md:w-2/3 w-full space-y-4">
          {/* Name & DOB */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Name *</label>
              <input
                {...register('name')}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Date of Birth *</label>
              <input
                {...register('dob')}
                type="date"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Email *</label>
              <input
                {...register('email')}
                type="email"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Mobile Number *</label>
              <input
                {...register('phone_number')}
                type="tel"
                className={`w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm ${
                  user?.phone_number ? 'cursor-not-allowed bg-gray-50' : ''
                }`}
                placeholder="Enter your phone number"
                disabled={!!user?.phone_number}
              />
            </div>
          </div>

          {/* Gender */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Gender *</label>
              <select
                {...register('gender')}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
                <option value="PREFER_NOT_TO_SAY"> PREFER NOT TO SAY</option>
                PREFER_NOT_TO_SAY
              </select>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition cursor-pointer"
            >
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
