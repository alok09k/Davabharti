'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken } from '@/features/auth/utils/tokenManager';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
import { useAuthModal } from '@/hooks/useAuthModal';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { openLogin } = useAuthModal();
  const { user, loading } = useAppSelector((state) => state.userProfile);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getToken();

      if (!token) {
        console.log('No token found, opening login modal');
        openLogin(window.location.pathname);
        setCheckingAuth(false);
        return;
      }

      // If we have a user, no need to fetch
      if (user) {
        console.log('User already exists, auth complete');
        setCheckingAuth(false);
        return;
      }

      // Fetch user profile if we have token but no user
      try {
        console.log('Fetching user profile...');
        await dispatch(fetchUserProfile()).unwrap();
        console.log('User profile fetched successfully');
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
        // If fetch fails, clear token and show login
        openLogin(window.location.pathname);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkAuth();
  }, [dispatch, user, openLogin]);

  const isLoading = checkingAuth || loading;

  // if (isLoading) {
  //   return (
  //     <div className="h-screen flex justify-center items-center bg-gray-50">
  //       <div className="text-center">
  //         <p className="text-gray-600 text-lg font-medium mb-4">Loading user data...</p>
  //         <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
  //       </div>
  //     </div>
  //   );
  // }

  return <>{children}</>;
};

export default AuthGuard;