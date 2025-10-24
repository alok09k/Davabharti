// 'use client';

// import { useEffect } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { toast } from 'sonner';
// import { setToken } from '@/features/auth/utils/tokenManager';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import { useAppDispatch } from '@/store/hooks';
// import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';

// export default function GoogleCallback() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const { restore } = useAuth();
//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     const token = searchParams.get('token');

//     const handleAuth = async () => {
//       if (!token) {
//         toast.error('Invalid or missing Google login token');
//         router.replace('/login');
//         return;
//       }

//       try {
//         // ✅ Save token to localStorage + axios headers
//         setToken(token);

//         // ✅ Restore session in Auth context
//         await restore();

//         // ✅ Fetch user profile and store in Redux
//         await dispatch(fetchUserProfile());

//         toast.success('Login successful!');

//         // Optional: if user profile incomplete
//         // (depends on your backend flag)
//         // router.replace('/user');
//         router.replace('/');
//       } catch (err) {
//         toast.error('Something went wrong while finalizing login');
//         router.replace('/login');
//       }
//     };

//     handleAuth();
//   }, [searchParams, router, restore, dispatch]);

//   return (
//     <div className="flex items-center justify-center min-h-screen">
//       <p className="text-gray-500 text-lg">Verifying your Google login...</p>
//     </div>
//   );
// }



// app/auth/google/callback/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useModal } from '@/context/ModalContext';
import { setToken, getToken, clearToken } from '@/features/auth/utils/tokenManager';
import { useAuth } from '@/features/auth/hook/useAuth';
import { useAppDispatch } from '@/store/hooks';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
import { toast } from 'sonner';

export default function GoogleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openAuthModal, closeAuthModal } = useModal();
  const { restore } = useAuth();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleGoogleCallback = async () => {
      const token = searchParams.get('token');
      const userDataParam = searchParams.get('user');
      const error = searchParams.get('error');

      if (error) {
        setError(error);
        toast.error('Google authentication failed');
        openAuthModal('login');
        setLoading(false);
        return;
      }

      if (!token) {
        setError('Invalid or missing Google login token');
        toast.error('Invalid or missing Google login token');
        openAuthModal('login');
        setLoading(false);
        return;
      }

      try {
        // ✅ Save token to localStorage + axios headers
        setToken(token);

        let userData;
        try {
          userData = userDataParam ? JSON.parse(decodeURIComponent(userDataParam)) : {};
        } catch {
          userData = {};
        }

        // ✅ Restore session in Auth context
        await restore();

        // Check if profile needs completion
        const needsProfileCompletion = userData?.is_profile_complete === false;

        if (needsProfileCompletion) {
          // Store user data for profile completion
          localStorage.setItem('pendingGoogleUser', JSON.stringify({
            token,
            userData,
            email: userData.email,
            name: userData.name
          }));
          
          // Open signup modal for profile completion
          openAuthModal('signup');
          toast.info('Please complete your profile to continue');
        } else {
          // ✅ Fetch user profile and store in Redux
          await dispatch(fetchUserProfile()).unwrap();
          
          toast.success('Google login successful!');
          closeAuthModal();
          
          // Redirect to home or intended page
          setTimeout(() => {
            router.push('/');
          }, 100);
        }

      } catch (err: any) {
        console.error('Google callback error:', err);
        const errorMessage = err?.message || 'Something went wrong while finalizing login';
        setError(errorMessage);
        toast.error(errorMessage);
        clearToken();
        openAuthModal('login');
      } finally {
        setLoading(false);
      }
    };

    handleGoogleCallback();
  }, [searchParams, router, restore, dispatch, openAuthModal, closeAuthModal]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Completing Google authentication...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => {
              openAuthModal('login');
              router.push('/');
            }}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return null;
}
