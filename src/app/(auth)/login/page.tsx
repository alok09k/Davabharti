// 'use client';
// import AuthLayout from '../components/AuthLayout';
// import { useAuthFlow } from '../hooks/useAuthFlow';
// export default function LoginPage() {
//   const auth = useAuthFlow('LOGIN');

//   return (
//     <AuthLayout
//       type={auth.stage === 'phone' ? 'login' : 'otp'}
//       onSubmit={auth.stage === 'phone' ? auth.handleSendOtp : auth.handleVerifyOtp}
//       onGoogleLogin={auth.handleGoogle}
//       loading={auth.stage === 'phone' ? auth.sending : auth.verifying}
//       loadingText={
//         auth.stage === 'phone'
//           ? auth.sending
//             ? 'Requesting OTP...'
//             : undefined
//           : auth.verifying
//             ? 'Verifying...'
//             : undefined
//       }
//     >
//       {auth.stage === 'phone' && (
//         <input
//           type="tel"
//           inputMode="numeric"
//           value={auth.phone}
//           onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
//           placeholder="Enter your mobile number"
//           className="md:mt-4 w-full border rounded-lg border-gray-300 py-1 text-center text-gray-700  text-base md:text-xl focus:outline-none focus:border-primary"
//         />
//       )}

//       {auth.stage === 'otp' && (
//         <div className="flex justify-center gap-1.5 md:gap-2 mt-4">
//           {auth.otp.map((digit, i) => (
//             <input
//               key={i}
//               id={`otp-${i}`}
//               type="tel"
//               inputMode="numeric"
//               maxLength={1}
//               value={digit}
//               onChange={(e) => auth.handleOtpChange(i, e.target.value)}
//               className="w-6 h-6 md:w-12 md:h-12 border rounded-md text-center text-base md:text-xl focus:outline-none focus:ring-2 focus:ring-primary"
//             />
//           ))}
//         </div>
//       )}
//     </AuthLayout>
//   );
// }

'use client';
import AuthLayout from '../components/AuthLayout';
import { useAuthFlow } from '../hooks/useAuthFlow';

export default function LoginPage() {
  const auth = useAuthFlow('LOGIN');

  return (
    <AuthLayout
      type={auth.stage === 'phone' ? 'login' : 'otp'}
      onSubmit={auth.stage === 'phone' ? auth.handleSendOtp : auth.handleVerifyOtp}
      onGoogleLogin={auth.handleGoogle}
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
      onResend={auth.handleResend}
    >
      {auth.stage === 'phone' && (
        <input
          type="tel"
          inputMode="numeric"
          value={auth.phone}
          onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
          placeholder="Enter your mobile number"
          className="md:mt-4 w-full border rounded-lg border-gray-300 py-1 text-center text-gray-700 text-base md:text-xl focus:outline-none focus:border-primary"
        />
      )}

      {auth.stage === 'otp' && (
        <div className="flex justify-center gap-1.5 md:gap-2 mt-4">
          {auth.otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="tel"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => auth.handleOtpChange(i, e.target.value)}
              className="w-6 h-6 md:w-12 md:h-12 border rounded-md text-center text-base md:text-xl focus:outline-none focus:ring-2 focus:ring-primary"
            />
          ))}
        </div>
      )}
    </AuthLayout>
  );
}
