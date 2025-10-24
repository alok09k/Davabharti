
// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { useModal } from '@/context/ModalContext';
// import { setToken, getToken, clearToken } from '@/features/auth/utils/tokenManager';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import { useAppDispatch } from '@/store/hooks';
// import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
// import { toast } from 'sonner';

// export default function GoogleCallback() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const { openAuthModal, closeAuthModal } = useModal();
//   const { restore } = useAuth();
//   const dispatch = useAppDispatch();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const handleGoogleCallback = async () => {
//       const token = searchParams.get('token');
//       const userDataParam = searchParams.get('user');
//       const error = searchParams.get('error');

//       if (error) {
//         setError(error);
//         toast.error('Google authentication failed');
//         openAuthModal('login');
//         setLoading(false);
//         return;
//       }

//       if (!token) {
//         setError('Invalid or missing Google login token');
//         toast.error('Invalid or missing Google login token');
//         openAuthModal('login');
//         setLoading(false);
//         return;
//       }

//       try {
//         // ✅ Save token to localStorage + axios headers
//         setToken(token);

//         let userData;
//         try {
//           userData = userDataParam ? JSON.parse(decodeURIComponent(userDataParam)) : {};
//         } catch {
//           userData = {};
//         }

//         // ✅ Restore session in Auth context
//         await restore();

//         // Check if profile needs completion
//         const needsProfileCompletion = userData?.is_profile_complete === false;

//         if (needsProfileCompletion) {
//           // Store user data for profile completion
//           localStorage.setItem('pendingGoogleUser', JSON.stringify({
//             token,
//             userData,
//             email: userData.email,
//             name: userData.name
//           }));
          
//           // Open signup modal for profile completion
//           openAuthModal('signup');
//           toast.info('Please complete your profile to continue');
//         } else {
//           // ✅ Fetch user profile and store in Redux
//           await dispatch(fetchUserProfile()).unwrap();
          
//           toast.success('Google login successful!');
//           closeAuthModal();
          
//           // Redirect to home or intended page
//           setTimeout(() => {
//             router.push('/');
//           }, 100);
//         }

//       } catch (err: any) {
//         console.error('Google callback error:', err);
//         const errorMessage = err?.message || 'Something went wrong while finalizing login';
//         setError(errorMessage);
//         toast.error(errorMessage);
//         clearToken();
//         openAuthModal('login');
//       } finally {
//         setLoading(false);
//       }
//     };

//     handleGoogleCallback();
//   }, [searchParams, router, restore, dispatch, openAuthModal, closeAuthModal]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
//           <p className="mt-4 text-gray-600">Completing Google authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-red-600 mb-4">Error: {error}</p>
//           <button 
//             onClick={() => {
//               openAuthModal('login');
//               router.push('/');
//             }}
//             className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
//           >
//             Return to Login
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return null;
// }

'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { setToken, clearToken } from '@/features/auth/utils/tokenManager';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';

export default function GoogleCallbackPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleGoogleCallback = async () => {
      const token = searchParams.get('token');

      if (!token) {
        console.error('No token found in Google callback URL');
        router.push('/');
        return;
      }

      try {
        // Save the token first
        setToken(token);

        // Fetch user profile using the new token
        const profile = await dispatch(fetchUserProfile()).unwrap();

        // ✅ Case 1: Profile exists and has phone_number → complete login
        if (profile && profile.phone_number) {
          localStorage.removeItem('pendingGoogleUser');
          router.push('/'); // redirect to homepage or dashboard
        } 
        // ✅ Case 2: Profile exists but missing phone → needs signup form
        else {
          localStorage.setItem(
            'pendingGoogleUser',
            JSON.stringify({ token, userData: profile })
          );
          router.push('/?openAuthModal=signup');
        }
      } catch (error) {
        // ✅ Case 3: Profile fetch failed (likely new Google user)
        console.error('Profile fetch failed after Google login:', error);
        clearToken();
        localStorage.setItem('pendingGoogleUser', JSON.stringify({ token }));
        router.push('/?openAuthModal=signup');
      }
    };

    handleGoogleCallback();
  }, [dispatch, router, searchParams]);

  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-gray-600 text-lg animate-pulse">
        Connecting your Google account...
      </p>
    </div>
  );
}
