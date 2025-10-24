//------------------------for modal--------------------

// 'use client';
// import { useState, useEffect } from 'react';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import { setToken } from '@/features/auth/utils/tokenManager';
// import { useRouter } from 'next/navigation';
// import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
// import { useAppDispatch } from '@/store/hooks';
// import type { OtpRequestResponse } from '@/features/auth/types';

// export type AuthStage = 'phone' | 'otp';

// export function useAuthFlow(mode: 'LOGIN' | 'SIGNUP') {
//   const router = useRouter();
//   const dispatch = useAppDispatch();
//   const { requestOtp, verifyOtpCode, restore, isAuthenticated } = useAuth();

//   const [phone, setPhone] = useState('');
//   const [otp, setOtp] = useState(Array(6).fill(''));
//   const [stage, setStage] = useState<AuthStage>('phone');
//   const [sending, setSending] = useState(false);
//   const [verifying, setVerifying] = useState(false);
//   const [secondsLeft, setSecondsLeft] = useState(0);
//   const [error, setError] = useState<string | null>(null);
//   const [success, setSuccess] = useState<string | null>(null);

//   const otpValue = otp.join('');

//   // ✅ Countdown timer
//   useEffect(() => {
//     if (secondsLeft <= 0) return;
//     const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
//     return () => clearInterval(id);
//   }, [secondsLeft]);

//   const validPhone = (p: string) => /^\d{10}$/.test(p.trim());

//   // ✅ Send OTP
//   const handleSendOtp = async () => {
//     setError(null);
//     setSuccess(null);

//     if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');

//     try {
//       setSending(true);
//       const resp = (await requestOtp(phone.trim(), mode).unwrap?.()) as OtpRequestResponse;
//       setSuccess(resp?.message ?? 'OTP sent successfully.');
//       setStage('otp');
//       setSecondsLeft(resp?.data?.user?.ttl_seconds ?? 60);
//     } catch (err: any) {
//       const backendError = err?.data?.message || err?.message || err?.error || 'Failed to send OTP';
//       setError(backendError);
//     } finally {
//       setSending(false);
//     }
//   };

//   // ✅ Verify OTP - REMOVED automatic redirects
//   const handleVerifyOtp = async (): Promise<{
//     success: boolean;
//     requiresProfileCompletion?: boolean;
//     message?: string;
//   }> => {
//     setError(null);
//     setSuccess(null);

//     if (!validPhone(phone)) {
//       setError('Enter a valid 10-digit phone number');
//       return { success: false };
//     }

//     if (!/^\d{6}$/.test(otpValue)) {
//       setError('Enter complete 6-digit OTP');
//       return { success: false };
//     }

//     try {
//       setVerifying(true);

//       const resp = (await verifyOtpCode(phone.trim(), otpValue).unwrap?.()) as {
//         token: string;
//         user?: any;
//         message?: string;
//         is_profile_complete?: boolean;
//       };

//       if (!resp.token) throw new Error('No access token received from server.');

//       setToken(resp.token);

//       // Only fetch profile if it's complete
//       if (resp.is_profile_complete) {
//         try {
//           await restore(); // This calls fetchMe
//           await dispatch(fetchUserProfile()).unwrap();
//         } catch (profileError) {
//           // Continue anyway - user can complete profile later
//         }
//       }

//       const message = resp.message ?? 'OTP verified successfully.';
//       setSuccess(message);

//       // Return result instead of redirecting
//       return {
//         success: true,
//         requiresProfileCompletion: resp.is_profile_complete === false,
//         message,
//       };
//     } catch (err: any) {
//       const backendError =
//         err?.data?.message || err?.message || err?.error || 'OTP verification failed';
//       setError(backendError);

//       // If verification failed, clear token
//       setToken(null);
//       return { success: false, message: backendError };
//     } finally {
//       setVerifying(false);
//     }
//   };

//   const handleResend = () => {
//     if (secondsLeft > 0) return;
//     handleSendOtp();
//   };

//   const handleOtpChange = (index: number, value: string) => {
//     if (!/^\d?$/.test(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);
//     if (value && index < otp.length - 1) {
//       document.getElementById(`otp-${index + 1}`)?.focus();
//     }
//   };

//   const handleGoogle = () => {
//     const frontendRedirect = `${window.location.origin}/auth/google/callback`;
//     const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
//     window.location.href = `${base}/api/v1/auth/google?redirect_uri=${encodeURIComponent(
//       frontendRedirect
//     )}`;
//   };

//   return {
//     // states
//     phone,
//     setPhone,
//     otp,
//     setOtp,
//     stage,
//     setStage,
//     sending,
//     verifying,
//     secondsLeft,
//     error,
//     setError,
//     success,
//     setSuccess,
//     otpValue,
//     isAuthenticated,

//     // handlers
//     handleSendOtp,
//     handleVerifyOtp,
//     handleResend,
//     handleOtpChange,
//     handleGoogle,
//   };
// }


//---------------added form

/// features/auth/hooks/useAuthFlow.ts
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/hook/useAuth';
import { setToken, clearToken } from '@/features/auth/utils/tokenManager';
import { useRouter } from 'next/navigation';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
import { useAppDispatch } from '@/store/hooks';
import type { OtpRequestResponse } from '@/features/auth/types';

export type AuthStage = 'phone' | 'otp' | 'profile';

export function useAuthFlow(mode: 'LOGIN' | 'SIGNUP') {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { requestOtp, verifyOtpCode, restore, isAuthenticated } = useAuth();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(Array(6).fill(''));
  const [stage, setStage] = useState<AuthStage>('phone');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [requiresProfile, setRequiresProfile] = useState(false);
  const [authCompleted, setAuthCompleted] = useState(false);

  const otpValue = otp.join('');

  // ✅ Countdown timer
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [secondsLeft]);

  const validPhone = (p: string) => /^\d{10}$/.test(p.trim());

  // ✅ Send OTP
  const handleSendOtp = async () => {
    setError(null);
    setSuccess(null);

    if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');

    try {
      setSending(true);
      const resp = (await requestOtp(phone.trim(), mode).unwrap?.()) as OtpRequestResponse;
      setSuccess(resp?.message ?? 'OTP sent successfully.');
      setStage('otp');
      setSecondsLeft(resp?.data?.user?.ttl_seconds ?? 60);
    } catch (err: any) {
      const backendError = err?.data?.message || err?.message || err?.error || 'Failed to send OTP';
      setError(backendError);
    } finally {
      setSending(false);
    }
  };

  // ✅ Verify OTP - FIXED: Call restore() even when profile is incomplete
  // const handleVerifyOtp = async (): Promise<{
  //   success: boolean;
  //   requiresProfileCompletion?: boolean;
  //   userData?: any;
  //   message?: string;
  // }> => {
  //   setError(null);
  //   setSuccess(null);

  //   if (!validPhone(phone)) {
  //     setError('Enter a valid 10-digit phone number');
  //     return { success: false };
  //   }

  //   if (!/^\d{6}$/.test(otpValue)) {
  //     setError('Enter complete 6-digit OTP');
  //     return { success: false };
  //   }

  //   try {
  //     setVerifying(true);

  //     const resp = (await verifyOtpCode(phone.trim(), otpValue).unwrap?.()) as {
  //       token: string;
  //       user?: any;
  //       message?: string;
  //       is_profile_complete?: boolean;
  //     };

  //     if (!resp.token) throw new Error('No access token received from server.');

  //     setToken(resp.token);
  //     setUserData(resp.user);

  //     // ✅ CRITICAL FIX: ALWAYS call restore() to update auth state
  //     await restore(); // This updates the user in useAuth hook

  //     // Check if profile needs completion
  //     const needsProfileCompletion = resp.is_profile_complete === false;

  //     if (!needsProfileCompletion) {
  //       // Profile is complete, fetch full profile
  //       try {
  //         await dispatch(fetchUserProfile()).unwrap();
  //         setAuthCompleted(true); // Mark auth as completed
  //       } catch (profileError) {
  //         console.error('Profile fetch error:', profileError);
  //       }
  //     } else {
  //       // ✅ IMPORTANT: Set requires profile but auth state is already updated via restore()
  //       setRequiresProfile(true);
  //     }

  //     const message = resp.message ?? 'OTP verified successfully.';
  //     setSuccess(message);

  //     return {
  //       success: true,
  //       requiresProfileCompletion: needsProfileCompletion,
  //       userData: resp.user,
  //       message,
  //     };
  //   } catch (err: any) {
  //     const backendError =
  //       err?.data?.message || err?.message || err?.error || 'OTP verification failed';
  //     setError(backendError);
  //     setToken(null);
  //     return { success: false, message: backendError };
  //   } finally {
  //     setVerifying(false);
  //   }
  // };
// ✅ FIXED: Verify OTP - Ensure authCompleted is set properly
const handleVerifyOtp = async (): Promise<{
  success: boolean;
  requiresProfileCompletion?: boolean;
  userData?: any;
  message?: string;
}> => {
  setError(null);
  setSuccess(null);

  if (!validPhone(phone)) {
    setError('Enter a valid 10-digit phone number');
    return { success: false };
  }

  if (!/^\d{6}$/.test(otpValue)) {
    setError('Enter complete 6-digit OTP');
    return { success: false };
  }

  try {
    setVerifying(true);

    const resp = (await verifyOtpCode(phone.trim(), otpValue).unwrap?.()) as {
      token: string;
      user?: any;
      message?: string;
      is_profile_complete?: boolean;
    };

    if (!resp.token) throw new Error('No access token received from server.');

    setToken(resp.token);
    setUserData(resp.user);

    // ✅ CRITICAL: ALWAYS call restore() to update auth state
    await restore();

    // Check if profile needs completion
    const needsProfileCompletion = resp.is_profile_complete === false;

    if (!needsProfileCompletion) {
      // Profile is complete - fetch full profile and mark auth completed
      try {
        await dispatch(fetchUserProfile()).unwrap();
        setAuthCompleted(true); // ✅ This triggers the redirect
        setSuccess(resp.message ?? 'Login successful!');
      } catch (profileError) {
        console.error('Profile fetch error:', profileError);
        // Even if profile fetch fails, auth is still complete
        setAuthCompleted(true);
      }
    } else {
      // Profile needs completion - move to profile stage
      setRequiresProfile(true);
      setStage('profile');
      setSuccess('Please complete your profile to continue');
    }

    return {
      success: true,
      requiresProfileCompletion: needsProfileCompletion,
      userData: resp.user,
      message: resp.message,
    };
  } catch (err: any) {
    const backendError =
      err?.data?.message || err?.message || err?.error || 'OTP verification failed';
    setError(backendError);
    clearToken(); // Clear invalid token
    return { success: false, message: backendError };
  } finally {
    setVerifying(false);
  }
};
  // ✅ FIXED: Handle profile completion - refresh auth state
const handleProfileComplete = async () => {
  try {
    // Fetch updated profile
    await dispatch(fetchUserProfile()).unwrap();
    
    // ✅ CRITICAL: Refresh auth state
    await restore();
    
    setRequiresProfile(false);
    setAuthCompleted(true); // ✅ This completes the auth flow
    setSuccess('Profile completed successfully!');
  } catch (error) {
    console.error('Profile completion error:', error);
    setError('Failed to complete profile. Please try again.');
    throw error;
  }
};

  // Handle modal close - remove token if profile not completed
  const handleModalClose = () => {
    if (requiresProfile && !authCompleted) {
      clearToken(); // Remove token if user closes modal without completing profile
    }
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    handleSendOtp();
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleGoogle = () => {
    const frontendRedirect = `${window.location.origin}/auth/google/callback`;
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
    window.location.href = `${base}/api/v1/auth/google?redirect_uri=${encodeURIComponent(
      frontendRedirect
    )}`;
  };

  return {
    // states
    phone,
    setPhone,
    otp,
    setOtp,
    stage,
    setStage,
    sending,
    verifying,
    secondsLeft,
    error,
    setError,
    success,
    setSuccess,
    otpValue,
    isAuthenticated,
    userData,
    requiresProfile,
    setRequiresProfile,
    authCompleted,
    setAuthCompleted,

    // handlers
    handleSendOtp,
    handleVerifyOtp,
    handleProfileComplete,
    handleModalClose,
    handleResend,
    handleOtpChange,
    handleGoogle,
  };
}