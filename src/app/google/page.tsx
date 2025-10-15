'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { setToken } from '@/features/auth/utils/tokenManager';
import { useAuth } from '@/features/auth/hook/useAuth';
import { useAppDispatch } from '@/store/hooks';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';

export default function GoogleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { restore } = useAuth();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = searchParams.get('token');

    const handleAuth = async () => {
      if (!token) {
        toast.error('Invalid or missing Google login token');
        router.replace('/login');
        return;
      }

      try {
        // ✅ Save token to localStorage + axios headers
        setToken(token);

        // ✅ Restore session in Auth context
        await restore();

        // ✅ Fetch user profile and store in Redux
        await dispatch(fetchUserProfile());

        toast.success('Login successful!');

        // Optional: if user profile incomplete
        // (depends on your backend flag)
        // router.replace('/user');
        router.replace('/');
      } catch (err) {
        console.error(err);
        toast.error('Something went wrong while finalizing login');
        router.replace('/login');
      }
    };

    handleAuth();
  }, [searchParams, router, restore, dispatch]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-gray-500 text-lg">Verifying your Google login...</p>
    </div>
  );
}
