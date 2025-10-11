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
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/features/auth/hook/useAuth';
import { setToken } from '@/features/auth/utils/tokenManager';
import { useRouter } from 'next/navigation';
import { fetchUserProfile } from '@/features/user-profile/userProfileThunks';
import { useAppDispatch } from '@/store/hooks';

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

  // Redirect if authenticated
  useEffect(() => {
    if (isAuthenticated) router.push('/');
  }, [isAuthenticated, router]);

  // Resend timer
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [secondsLeft]);

  const validPhone = (p: string) => /^\d{10}$/.test(p.trim());

  const handleSendOtp = async () => {
    setError(null);
    setSuccess(null);
    if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');

    try {
      setSending(true);
      await requestOtp(phone.trim(), mode).unwrap?.();
      setSuccess('OTP sent. Enter the OTP below.');
      setStage('otp');
      setSecondsLeft(30);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to send OTP');
    } finally {
      setSending(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError(null);
    setSuccess(null);

    if (!validPhone(phone)) return setError('Enter a valid 10-digit phone number');
    if (!/^\d{6}$/.test(otpValue)) return setError('Enter complete OTP');

    try {
      setVerifying(true);
      const resp = await verifyOtpCode(phone.trim(), otpValue).unwrap?.();
      const token = resp?.token;

      if (token) {
        setToken(token); // ✅ Store token globally (localStorage + axios headers)
        await restore(); // Rehydrate auth state
        await dispatch(fetchUserProfile()); // ✅ Fetch and store user profile
        setSuccess(`${mode === 'SIGNUP' ? 'Sign up' : 'Login'} successful — redirecting...`);
        router.push('/'); // Redirect to home or dashboard
      } else {
        setError('No token received from server');
      }
    } catch (err: any) {
      setError(err?.message ?? 'OTP verification failed');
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
    window.location.href = `${base}/api/v1/auth/google?redirect_uri=${encodeURIComponent(frontendRedirect)}`;
  };

  return {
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
    success,
    otpValue,
    handleSendOtp,
    handleVerifyOtp,
    handleResend,
    handleOtpChange,
    handleGoogle,
  };
}
