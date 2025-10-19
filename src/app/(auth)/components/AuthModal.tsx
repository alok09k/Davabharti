// // components/auth/AuthModal.tsx (Fixed)
// 'use client';

// import { useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
// } from '@/components/ui/dialog';
// import { useModal } from '@/context/ModalContext';
// import AuthLayout from './AuthLayout';
// import { useAuthFlow } from '../hooks/useAuthFlow';

// export default function AuthModal() {
//   const { authModal, closeAuthModal, redirectUrl } = useModal();
//   const isOpen = authModal !== null;
  
//   const auth = useAuthFlow(authModal === 'login' ? 'LOGIN' : 'SIGNUP');

//   // Handle successful authentication
//   useEffect(() => {
//     if (auth.isAuthenticated && isOpen) {
//       closeAuthModal();
      
//       // Redirect if there's a redirect URL
//       if (redirectUrl) {
//         window.location.href = redirectUrl;
//       }
//     }
//   }, [auth.isAuthenticated, isOpen, closeAuthModal, redirectUrl]);

//   // Reset auth flow when modal closes
//   useEffect(() => {
//     if (!isOpen) {
//       // Reset the auth flow state after a short delay to allow animation
//       const timer = setTimeout(() => {
//         auth.setStage('phone');
//         auth.setPhone('');
//         auth.setOtp(Array(6).fill(''));
//         auth.setError(null);
//         auth.setSuccess(null);
//       }, 300);
      
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen]);

//   const handleSwitchAuth = () => {
//     const newType = authModal === 'login' ? 'signup' : 'login';
//     const { openAuthModal } = useModal();
//     // Fix the redirectUrl type issue
//     openAuthModal(newType, redirectUrl || undefined);
//   };

//   if (!isOpen) return null;

//   return (
//     <Dialog open={isOpen} onOpenChange={closeAuthModal}>
        
//       <DialogContent className="max-w-[90dvw] min-w-[96dvw] md:min-w-[80dvw] min-h-[98vh]  md:min-h-[90dvh] px-0 py-10 overflow-hidden bg-transparent border-none">
//         <div className="bg-white rounded-lg">
//           <AuthLayout
//             type={auth.stage === 'phone' ? (authModal as 'login' | 'signup') : 'otp'}
//             onSubmit={auth.stage === 'phone' ? auth.handleSendOtp : auth.handleVerifyOtp}
//             onGoogleLogin={auth.handleGoogle}
//             onSwitchAuth={handleSwitchAuth}
//             loading={auth.stage === 'phone' ? auth.sending : auth.verifying}
//             loadingText={
//               auth.stage === 'phone'
//                 ? auth.sending
//                   ? 'Requesting OTP...'
//                   : undefined
//                 : auth.verifying
//                 ? 'Verifying...'
//                 : undefined
//             }
//             error={auth.error}
//             success={auth.success}
//             secondsLeft={auth.secondsLeft}
//             onResend={auth.handleResend}
//           >
//             {auth.stage === 'phone' && (
//               <input
//                 type="tel"
//                 inputMode="numeric"
//                 value={auth.phone}
//                 onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
//                 placeholder="Enter your mobile number"
//                 className="md:mt-4 w-full border rounded-lg border-gray-300 py-3 text-center text-gray-700 text-base md:text-xl focus:outline-none focus:border-primary"
//               />
//             )}

//             {auth.stage === 'otp' && (
//               <div className="flex justify-center gap-1.5 md:gap-2 mt-4">
//                 {auth.otp.map((digit, i) => (
//                   <input
//                     key={i}
//                     id={`otp-${i}`}
//                     type="tel"
//                     inputMode="numeric"
//                     maxLength={1}
//                     value={digit}
//                     onChange={(e) => auth.handleOtpChange(i, e.target.value)}
//                     className="w-8 h-8 md:w-12 md:h-12 border rounded-md text-center text-base md:text-xl focus:outline-none focus:ring-2 focus:ring-primary"
//                   />
//                 ))}
//               </div>
//             )}
//           </AuthLayout>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// components/auth/AuthModal.tsx (FIXED)
// 'use client';

// import { useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
// } from '@/components/ui/dialog';
// import { useModal } from '@/context/ModalContext';
// import AuthLayout from './AuthLayout';
// import { useAuthFlow } from '../hooks/useAuthFlow';

// export default function AuthModal() {
//   const { authModal, closeAuthModal, redirectUrl, openAuthModal } = useModal(); // ✅ Add openAuthModal here
//   const isOpen = authModal !== null;
  
//   const auth = useAuthFlow(authModal === 'login' ? 'LOGIN' : 'SIGNUP');

//   // Handle successful authentication
//   useEffect(() => {
//     if (auth.isAuthenticated && isOpen) {
//       closeAuthModal();
      
//       // Redirect if there's a redirect URL
//       if (redirectUrl) {
//         window.location.href = redirectUrl;
//       }
//     }
//   }, [auth.isAuthenticated, isOpen, closeAuthModal, redirectUrl]);

//   // Reset auth flow when modal closes
//   useEffect(() => {
//     if (!isOpen) {
//       // Reset the auth flow state after a short delay to allow animation
//       const timer = setTimeout(() => {
//         auth.setStage('phone');
//         auth.setPhone('');
//         auth.setOtp(Array(6).fill(''));
//         auth.setError(null);
//         auth.setSuccess(null);
//       }, 300);
      
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen]);

//   const handleSwitchAuth = () => {
//     const newType = authModal === 'login' ? 'signup' : 'login';
//     // ✅ Now using openAuthModal from the hook call above
//     openAuthModal(newType, redirectUrl || undefined);
//   };

//   if (!isOpen) return null;

//   return (
//     <Dialog open={isOpen} onOpenChange={closeAuthModal}>
//       <DialogContent className="max-w-[90dvw] md:max-w-[80dvw] min-h-[98dvh] md:min-h-[80dvh] p-0 overflow-hidden bg-transparent border-none">
//         <div className="bg-white rounded-lg h-full">
//           <AuthLayout
//             type={auth.stage === 'phone' ? (authModal as 'login' | 'signup') : 'otp'}
//             onSubmit={auth.stage === 'phone' ? auth.handleSendOtp : auth.handleVerifyOtp}
//             onGoogleLogin={auth.handleGoogle}
//             onSwitchAuth={handleSwitchAuth}
//             loading={auth.stage === 'phone' ? auth.sending : auth.verifying}
//             loadingText={
//               auth.stage === 'phone'
//                 ? auth.sending
//                   ? 'Requesting OTP...'
//                   : undefined
//                 : auth.verifying
//                 ? 'Verifying...'
//                 : undefined
//             }
//             error={auth.error}
//             success={auth.success}
//             secondsLeft={auth.secondsLeft}
//             onResend={auth.handleResend}
//           >
//             {auth.stage === 'phone' && (
//               <input
//                 type="tel"
//                 inputMode="numeric"
//                 value={auth.phone}
//                 onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
//                 placeholder="Enter your mobile number"
//                 className="md:mt-4 w-full border rounded-lg border-gray-300 py-3 text-center text-gray-700 text-base md:text-xl focus:outline-none focus:border-primary"
//               />
//             )}

//             {auth.stage === 'otp' && (
//               <div className="flex justify-center gap-1.5 md:gap-2 mt-4">
//                 {auth.otp.map((digit, i) => (
//                   <input
//                     key={i}
//                     id={`otp-${i}`}
//                     type="tel"
//                     inputMode="numeric"
//                     maxLength={1}
//                     value={digit}
//                     onChange={(e) => auth.handleOtpChange(i, e.target.value)}
//                     className="w-8 h-8 md:w-12 md:h-12 border rounded-md text-center text-base md:text-xl focus:outline-none focus:ring-2 focus:ring-primary"
//                   />
//                 ))}
//               </div>
//             )}
//           </AuthLayout>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }



'use client';

import { useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { useModal } from '@/context/ModalContext';
import AuthLayout from './AuthLayout';
import { useAuthFlow } from '../hooks/useAuthFlow';

export default function AuthModal() {
  const { authModal, closeAuthModal, redirectUrl, openAuthModal } = useModal();
  const isOpen = authModal !== null;
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  const auth = useAuthFlow(authModal === 'login' ? 'LOGIN' : 'SIGNUP');

  // Handle successful authentication
  useEffect(() => {
    if (auth.isAuthenticated && isOpen) {
      closeAuthModal();
      
      // Redirect if there's a redirect URL
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    }
  }, [auth.isAuthenticated, isOpen, closeAuthModal, redirectUrl]);

  // Reset auth flow when modal closes
  useEffect(() => {
    if (!isOpen) {
      // Reset the auth flow state after a short delay to allow animation
      const timer = setTimeout(() => {
        auth.setStage('phone');
        auth.setPhone('');
        auth.setOtp(Array(6).fill(''));
        auth.setError(null);
        auth.setSuccess(null);
      }, 300);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Auto-focus first OTP input when stage changes to OTP
  useEffect(() => {
    if (auth.stage === 'otp' && otpInputRefs.current[0]) {
      const timer = setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [auth.stage]);

  const handleSwitchAuth = () => {
    const newType = authModal === 'login' ? 'signup' : 'login';
    openAuthModal(newType, redirectUrl || undefined);
  };

  // Enhanced OTP change handler with backspace improvements
  const handleOtpChange = (index: number, value: string) => {
    auth.handleOtpChange(index, value);
    
    // Auto-focus next input
    if (value && index < 5 && otpInputRefs.current[index + 1]) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  // Enhanced OTP key down handler for backspace behavior
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      
      const currentOtp = [...auth.otp];
      
      // If current field is empty and we're not on first field
      if (!currentOtp[index] && index > 0) {
        // Focus previous field and clear it
        otpInputRefs.current[index - 1]?.focus();
        auth.handleOtpChange(index - 1, '');
      } 
      // If current field has value, clear it but stay focused
      else if (currentOtp[index]) {
        auth.handleOtpChange(index, '');
      }
      // Handle multiple backspace when holding
      else {
        // Clear all fields from current position backwards
        let clearIndex = index;
        while (clearIndex >= 0) {
          auth.handleOtpChange(clearIndex, '');
          clearIndex--;
        }
        // Focus first field
        otpInputRefs.current[0]?.focus();
      }
    }
  };

  // Handle OTP paste
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/[^\d]/g, '').slice(0, 6);
    const newOtp = [...auth.otp];
    
    pasteData.split('').forEach((char, index) => {
      if (index < 6) {
        newOtp[index] = char;
      }
    });
    
    auth.setOtp(newOtp);
    
    // Focus the next empty field or last field
    const nextEmptyIndex = newOtp.findIndex(val => !val);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    if (otpInputRefs.current[focusIndex]) {
      otpInputRefs.current[focusIndex]?.focus();
    }
  };

  // Enhanced resend OTP handler
  const handleResendOtp = () => {
    if (auth.handleResend) {
      // Clear OTP fields
      auth.setOtp(Array(6).fill(''));
      // Focus first input
      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 100);
      // Call original resend handler
      auth.handleResend();
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={closeAuthModal}>
      <DialogContent className="max-w-[95vw] md:max-w-6xl md:h-[95vh] md:h-[85vh] p-0 overflow-hidden bg-transparent border-none">
        <div className="bg-white rounded-lg h-full flex items-center justify-center">
          <AuthLayout
            type={auth.stage === 'phone' ? (authModal as 'login' | 'signup') : 'otp'}
            onSubmit={auth.stage === 'phone' ? auth.handleSendOtp : auth.handleVerifyOtp}
            onGoogleLogin={auth.handleGoogle}
            onSwitchAuth={handleSwitchAuth}
            loading={auth.stage === 'phone' ? auth.sending : auth.verifying}
            loadingText={
              auth.stage === 'phone'
                ? auth.sending
                  ? 'Requesting OTP...'
                  : undefined
                : auth.verifying
                ? 'Verifying...'
                : undefined
            }
            error={auth.error}
            success={auth.success}
            secondsLeft={auth.secondsLeft}
            onResend={handleResendOtp}
          >
            {auth.stage === 'phone' && (
              <input
                type="tel"
                inputMode="numeric"
                value={auth.phone}
                onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
                placeholder="Enter your mobile number"
                className="w-full border rounded-lg border-gray-300 py-3 text-center text-gray-700 text-base md:text-xl focus:outline-none focus:border-primary"
              />
            )}

            {auth.stage === 'otp' && (
              <div className="flex justify-center gap-1.5 md:gap-2 mt-4">
                {auth.otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpInputRefs.current[i] = el;
                    }}
                    id={`otp-${i}`}
                    type="tel"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    onPaste={i === 0 ? handleOtpPaste : undefined}
                    className="w-8 h-8 md:w-12 md:h-12 border rounded-md text-center text-base md:text-xl focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ))}
              </div>
            )}
          </AuthLayout>
        </div>
      </DialogContent>
    </Dialog>
  );
}