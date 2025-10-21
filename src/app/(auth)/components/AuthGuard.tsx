// 'use client';
// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { getToken } from '@/features/auth/utils/tokenManager';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';

// interface AuthGuardProps {
//   children: React.ReactNode;
// }

// const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
//   const router = useRouter();
//   const dispatch = useAppDispatch();
//   const { user, loading } = useAppSelector((state) => state.userProfile); // ✅ changed `profile` → `user`
//   const [checkingAuth, setCheckingAuth] = useState(true);

//   useEffect(() => {
//     const token = getToken();

//     if (!token) {
//       router.replace('/login');
//       return;
//     }

//     if (!user) {
//       dispatch(fetchUserProfile()).finally(() => setCheckingAuth(false));
//     } else {
//       setCheckingAuth(false);
//     }
//   }, [dispatch, user, router]);

//   const isLoading = checkingAuth || loading;

//   if (isLoading) {
//     return (
//       <div className="h-screen flex justify-center items-center bg-gray-50">
//         <p className="text-gray-600 text-lg font-medium">Loading user data...</p>
//       </div>
//     );
//   }

//   return <>{children}</>;
// };

// export default AuthGuard;

// components/AuthGuard.tsx (Updated)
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
    const token = getToken();

    if (!token) {
      // Instead of redirecting to login page, open login modal
      openLogin(window.location.pathname);
      setCheckingAuth(false);
      return;
    }

    if (!user) {
      dispatch(fetchUserProfile()).finally(() => setCheckingAuth(false));
    } else {
      setCheckingAuth(false);
    }
  }, [dispatch, user, router, openLogin]);

  const isLoading = checkingAuth || loading;

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center bg-gray-50">
        <p className="text-gray-600 text-lg font-medium">Loading user data...</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
