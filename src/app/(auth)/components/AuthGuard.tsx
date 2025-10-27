'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, clearToken } from '@/features/auth/utils/tokenManager';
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

      // 1️⃣ No token → show login modal
      if (!token) {
        console.log('No token found → opening login modal');
        openLogin(window.location.pathname);
        setCheckingAuth(false);
        return;
      }

      // 2️⃣ Token exists → user is considered authenticated
      // Fetch profile if not already loaded
      if (!user) {
        try {
          console.log('Token found → fetching user profile...');
          await dispatch(fetchUserProfile()).unwrap();
          console.log('User profile fetched successfully');
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
          // ⚠️ Instead of forcing logout, just allow access since token exists
          // Optionally, you can clear the token if it's invalid:
          // clearToken();
          // openLogin(window.location.pathname);
        }
      }

      setCheckingAuth(false);
    };

    checkAuth();
  }, [dispatch, user, openLogin]);

  const isLoading = checkingAuth || loading;

  // 3️⃣ Only show loader when verifying token (initial check)
  if (checkingAuth) {
    return (
      <div className="h-screen flex justify-center items-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 text-lg font-medium mb-4">
            Checking authentication...
          </p>
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  // 4️⃣ If token exists, but profile fetch fails → still allow access
  return <>{children}</>;
};

export default AuthGuard;
