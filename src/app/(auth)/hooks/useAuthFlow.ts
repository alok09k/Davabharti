// 'use client';
// import { useState, useEffect } from 'react';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import { setToken } from '@/features/auth/utils/tokenManager';
// import { useRouter } from 'next/navigation';

// export type AuthStage = 'phone' | 'otp';

// export function useAuthFlow(mode: 'LOGIN' | 'SIGNUP') {
//   const router = useRouter();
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

//   // redirect if authenticated
//   useEffect(() => {
//     if (isAuthenticated) router.push('/');
//   }, [isAuthenticated, router]);

//   // resend timer
//   useEffect(() => {
//     if (secondsLeft <= 0) return;
//     const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
//     return () => clearInterval(id);
//   }, [secondsLeft]);

//   const validPhone = (p: string) => /^\d{10}$/.test(p.trim());

//   const handleSendOtp = async () => {
//     setError(null); setSuccess(null);
//     if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');

//     try {
//       setSending(true);
//       await requestOtp(phone.trim(), mode).unwrap?.();
//       setSuccess('OTP sent. Enter the OTP below.');
//       setStage('otp');
//       setSecondsLeft(30);
//     } catch (err: any) {
//       setError(err?.message ?? 'Failed to send OTP');
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     setError(null); setSuccess(null);
//     if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
//     if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete OTP');

//     try {
//       setVerifying(true);
//       const resp = await verifyOtpCode(phone.trim(), otpValue).unwrap?.();
//       setToken(resp.token);
//       await restore();
//       setSuccess(`${mode === 'SIGNUP' ? 'Sign up' : 'Login'} successful — redirecting...`);
//       router.push('/');
//     } catch (err: any) {
//       setError(err?.message ?? 'OTP verification failed');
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
//     window.location.href = `${base}/api/v1/auth/google?redirect_uri=${encodeURIComponent(frontendRedirect)}`;
//   };

//   return {
//     phone, setPhone,
//     otp, setOtp,
//     stage, setStage,
//     sending, verifying, secondsLeft,
//     error, success,
//     otpValue,
//     handleSendOtp,
//     handleVerifyOtp,
//     handleResend,
//     handleOtpChange,
//     handleGoogle
//   };
// }
// hooks/useAuthFlow.ts

//-------------------before bug fix-----------------------------------
// 'use client';
// import { useState, useEffect } from 'react';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import { setToken } from '@/features/auth/utils/tokenManager';
// import { useRouter } from 'next/navigation';
// import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
// import { useAppDispatch } from '@/store/hooks';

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

//   // Redirect if authenticated
//   useEffect(() => {
//     if (isAuthenticated) router.push('/');
//   }, [isAuthenticated, router]);

//   // Resend timer
//   useEffect(() => {
//     if (secondsLeft <= 0) return;
//     const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
//     return () => clearInterval(id);
//   }, [secondsLeft]);

//   const validPhone = (p: string) => /^\d{10}$/.test(p.trim());

//   const handleSendOtp = async () => {
//     setError(null);
//     setSuccess(null);
//     if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');

//     try {
//       setSending(true);
//       await requestOtp(phone.trim(), mode).unwrap?.();
//       setSuccess('OTP sent. Enter the OTP below.');
//       setStage('otp');
//       setSecondsLeft(30);
//     } catch (err: any) {
//       setError(err?.message ?? 'Failed to send OTP');
//     } finally {
//       setSending(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     setError(null);
//     setSuccess(null);

//     if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
//     if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete OTP');

//     try {
//       setVerifying(true);
//       const resp = await verifyOtpCode(phone.trim(), otpValue).unwrap?.();
//       const token = resp?.token;

//       if (token) {
//         setToken(token); // ✅ Store token globally (localStorage + axios headers)
//         await restore(); // Rehydrate auth state
//         await dispatch(fetchUserProfile()); // ✅ Fetch and store user profile
//         setSuccess(`${mode === 'SIGNUP' ? 'Sign up' : 'Login'} successful — redirecting...`);
//         router.push('/'); // Redirect to home or dashboard
//       } else {
//         setError('No token received from server');
//       }
//     } catch (err: any) {
//       setError(err?.message ?? 'OTP verification failed');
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
//     window.location.href = `${base}/api/v1/auth/google?redirect_uri=${encodeURIComponent(frontendRedirect)}`;
//   };

//   return {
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
//     success,
//     otpValue,
//     handleSendOtp,
//     handleVerifyOtp,
//     handleResend,
//     handleOtpChange,
//     handleGoogle,
//   };
// }



//-------------------------------after bug fixed----------------------------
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

//   // ✅ Auto-redirect if already logged in
//   useEffect(() => {
//     if (isAuthenticated) router.push('/');
//   }, [isAuthenticated, router]);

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
//       const backendError =
//         err?.data?.message || err?.message || err?.error || 'Failed to send OTP';
//       setError(backendError);
//     } finally {
//       setSending(false);
//     }
//   };

//   // ✅ Verify OTP
//   // const handleVerifyOtp = async () => {
//   //   setError(null);
//   //   setSuccess(null);

//   //   if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
//   //   if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete 6-digit OTP');

//   //   try {
//   //     setVerifying(true);

//   //     const resp = (await verifyOtpCode(phone.trim(), otpValue).unwrap?.()) as {
//   //       token: string;
//   //       user?: any;
//   //       message?: string;
//   //       is_profile_complete?: boolean;
//   //     };

//   //     if (!resp.token) throw new Error('No access token received from server.');

//   //     setToken(resp.token);
//   //     await restore();
//   //     await dispatch(fetchUserProfile());

//   //     const message = resp.message ?? 'OTP verified successfully.';
//   //     setSuccess(message);

//   //     // ✅ Redirect based on profile completion
//   //     if (resp.is_profile_complete === false) {
//   //       router.push('/user');
//   //     } else {
//   //       router.push('/');
//   //     }
//   //   } catch (err: any) {
//   //     const backendError =
//   //       err?.data?.message || err?.message || err?.error || 'OTP verification failed';
//   //     setError(backendError);
//   //   } finally {
//   //     setVerifying(false);
//   //   }
//   // };
// // after "profile upload failed"
// const handleVerifyOtp = async () => {
//   setError(null);
//   setSuccess(null);

//   if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
//   if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete 6-digit OTP');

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
    
//     // Only fetch profile if it's complete, otherwise redirect to profile completion
//     if (resp.is_profile_complete) {
//       try {
//         await restore(); // This calls fetchMe
//         await dispatch(fetchUserProfile()).unwrap();
//       } catch (profileError) {
//         console.warn('Profile fetch failed, but user is authenticated');
//         // Continue anyway - user can complete profile later
//       }
//     }

//     const message = resp.message ?? 'OTP verified successfully.';
//     setSuccess(message);

//     // ✅ Redirect based on profile completion
//     if (resp.is_profile_complete === false) {
//       router.push('/user'); // Redirect to profile completion
//     } else {
//       router.push('/');
//     }
//   } catch (err: any) {
//     const backendError =
//       err?.data?.message || err?.message || err?.error || 'OTP verification failed';
//     setError(backendError);
    
//     // If verification failed, clear token
//     setToken(null);
//   } finally {
//     setVerifying(false);
//   }
// };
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
//     console.log(base)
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
//     success,
//     otpValue,

//     // handlers
//     handleSendOtp,
//     handleVerifyOtp,
//     handleResend,
//     handleOtpChange,
//     handleGoogle,
//   };
// }

//------------------------for modal--------------------

// features/auth/hooks/useAuthFlow.ts (FINAL CORRECTED VERSION)
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/hook/useAuth';
import { setToken } from '@/features/auth/utils/tokenManager';
import { useRouter } from 'next/navigation';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
import { useAppDispatch } from '@/store/hooks';
import type { OtpRequestResponse } from '@/features/auth/types';

export type AuthStage = 'phone' | 'otp';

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

  const otpValue = otp.join('');

  // ✅ Auto-redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) router.push('/');
  }, [isAuthenticated, router]);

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
      const backendError =
        err?.data?.message || err?.message || err?.error || 'Failed to send OTP';
      setError(backendError);
    } finally {
      setSending(false);
    }
  };

  // ✅ Verify OTP
  const handleVerifyOtp = async () => {
    setError(null);
    setSuccess(null);

    if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
    if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete 6-digit OTP');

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
      
      // Only fetch profile if it's complete, otherwise redirect to profile completion
      if (resp.is_profile_complete) {
        try {
          await restore(); // This calls fetchMe
          await dispatch(fetchUserProfile()).unwrap();
        } catch (profileError) {
          console.warn('Profile fetch failed, but user is authenticated');
          // Continue anyway - user can complete profile later
        }
      }

      const message = resp.message ?? 'OTP verified successfully.';
      setSuccess(message);

      // ✅ Redirect based on profile completion
      if (resp.is_profile_complete === false) {
        router.push('/user'); // Redirect to profile completion
      } else {
        router.push('/');
      }
    } catch (err: any) {
      const backendError =
        err?.data?.message || err?.message || err?.error || 'OTP verification failed';
      setError(backendError);
      
      // If verification failed, clear token
      setToken(null);
    } finally {
      setVerifying(false);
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
    setError, // ✅ ADDED THIS
    success,
    setSuccess, // ✅ ADDED THIS
    otpValue,
    isAuthenticated, // ✅ ADDED THIS

    // handlers
    handleSendOtp,
    handleVerifyOtp,
    handleResend,
    handleOtpChange,
    handleGoogle,
  };
}