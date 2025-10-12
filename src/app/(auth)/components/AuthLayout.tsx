// // components/shared/auth/AuthLayout.tsx
// 'use client';

// import React, { ReactNode } from 'react';

// import Link from 'next/link';
// import Carousel from '@/components/shared/carousel/Carousel';
// import AuthSlideCard from '@/components/shared/card/AuthSlideCard';

// export const bannerItems = [
//   {
//     image: "/auth/Home-Delivery-of-Medicines.png",
//     title: "Free Home delivery",
//     description: "Explore amazing destinations and make unforgettable memories.",
//   },
//   {
//     image: "/auth/Helthcare.png",
//     title: "Adventure Awaits",
//     description: "Gear up for thrilling experiences in every corner of the globe.",
//   },
//   {
//     image: "/auth/Health-Related-Queries.png",
//     title: "Relax and Unwind",
//     description: "Find peace in beautiful landscapes and serene escapes.",
//   },
//   {
//     image: "/auth/imgi_36_ms8c7ad5qcgne2xhdlc3.png",
//     title: "Cultural Journeys",
//     description: "Immerse yourself in rich cultures and vibrant traditions.",
//   },
//   {
//     image: "/auth/Know-Your-Medicines.png",
//     title: "Food & Flavor",
//     description: "Savor the tastes of the world with unique culinary adventures.",
//   },
//   {
//     image: "/imgi_38_dlqs6iyqezfblkzohx0t.png",
//     title: "Hidden Gems",
//     description: "Discover secret spots off the beaten path that inspire awe.",
//   },
// ];

// interface AuthLayoutProps {
//   type: 'login' | 'signup' | 'otp';
//   onSubmit: () => void;
//   onGoogleLogin: () => void;
//   children: ReactNode;
// }

// const AuthLayout: React.FC<AuthLayoutProps> = ({ type, onSubmit, onGoogleLogin, children }) => {
//   const title = type === 'login' ? 'Login' : type === 'signup' ? 'Sign Up' : 'Enter OTP';
//   const description =
//     type === 'login'
//       ? 'Get access to your orders, lab tests & doctor consultations'
//       : type === 'signup'
//       ? 'Please enter your Mobile number to receive One Time Password (OTP)'
//       : 'Enter the OTP sent to your mobile number';

//   return (
//     <main>
//       <div className="min-h-[90dvh] flex flex-col md:flex-row px-4 md:px-10 py-6 md:py-8">

//         {/* Carousel Section */}
//         <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] border-b md:border-b-0 md:border-r border-gray-200 flex justify-center items-center">
//           <div className="w-full max-w-[450px]">
//             <Carousel
//               items={bannerItems}
//               slidesPerViewDesktop={1}
//               slidesPerViewTablet={1}
//               slidesPerViewMobile={1}
//               spaceBetween={0}
//               autoplay
//               loop
//               showPagination
//               showArrows={false}
//               centeredSlides
//               renderItem={(item) => <AuthSlideCard item={item} />}
//             />
//           </div>
//         </div>

//         {/* Auth Form Section */}
//         <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] bg-white flex flex-col md:pt-20 md:pb-6 px-4 md:px-20 items-center mt-6 md:mt-0">
//           <div className="h-full flex flex-col justify-between w-full">
//             {/* Title & Description */}
//             <div className="flex flex-col items-center">
//               <h1 className="text-xl md:text-4xl">{title}</h1>
//               <p className="text-gray-500 text-sm md:text-base mt-3 md:mt-6 text-center md:text-start">
//                 {description}
//               </p>
//             </div>

//              {/* OR Divider + Google */}
//               {type !== 'otp' && (
//                 <>

//                   <button
//                     onClick={onGoogleLogin}
//                     className="w-full mt-3 md:mt-6 text-sm md:text-base border rounded-md px-4 py-1 md:py-2 flex items-center justify-center gap-2 hover:bg-slate-50"
//                   >
//                     <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none">
//                       <path fill="#EA4335" d="M24 9.5c3.7 0 6.3 1.6 7.8 2.9l5.7-5.6C34 3.8 29.5 2 24 2 14.8 2 6.9 7.6 3.3 15.6l6.8 5.3C11.8 15.1 17.4 9.5 24 9.5z" />
//                       <path fill="#34A853" d="M46.5 24c0-1.6-.1-2.8-.4-4H24v7.6h12.8c-.6 3.5-2.9 6.3-6.3 8.2l6.9 5.3C43.4 36.4 46.5 30.7 46.5 24z" />
//                       <path fill="#4A90E2" d="M9.9 29.2C8.7 26.9 8 24.6 8 22s.7-4.9 1.9-7.2L2.8 9.5C.9 13.2 0 17.5 0 22s.9 8.8 2.8 12.5l7.1-5.3z" />
//                       <path fill="#FBBC05" d="M24 46c6.6 0 12.2-2.2 16.3-6l-7.7-6.1C30.8 33.5 27.8 34.9 24 34.9c-6.6 0-12.2-5.6-13.9-12.7L2.1 30.8C4.9 38.4 14.8 46 24 46z" />
//                     </svg>
//                     Continue with Google
//                   </button>
//                    <div className="flex justify-center mt-3 ">
//                     <p className="text-sm md:text-base">OR</p>
//                   </div>
//                 </>
//               )}
//             {/* Form / Inputs */}
//             <div className="mt-8 md:mt-0 flex flex-col w-full">
//               {/* children will be input fields or OTP boxes */}
//               {children}

//               {/* Submit Button */}
//               <button
//                 onClick={onSubmit}
//                 className="w-full bg-primary py-1 md:py-2 text-base md:text-xl lg:text-2xl font-bold rounded-lg text-white mt-6 md:mt-16"
//               >
//                 {type === 'login' ? 'Login' : type === 'signup' ? 'Sign Up' : 'Verify & Continue'}
//               </button>

//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default AuthLayout;

// components/shared/auth/AuthLayout.tsx
// 'use client';

// import React, { ReactNode } from 'react';
// import Link from 'next/link';
// import Carousel from '@/components/shared/carousel/Carousel';
// import AuthSlideCard from '@/components/shared/card/AuthSlideCard';

// export const bannerItems = [
//   { image: "/auth/Home-Delivery-of-Medicines.png", title: "Free Home delivery", description: "Explore amazing destinations and make unforgettable memories." },
//   { image: "/auth/Helthcare.png", title: "Adventure Awaits", description: "Gear up for thrilling experiences in every corner of the globe." },
//   { image: "/auth/Health-Related-Queries.png", title: "Relax and Unwind", description: "Find peace in beautiful landscapes and serene escapes." },
//   { image: "/auth/imgi_36_ms8c7ad5qcgne2xhdlc3.png", title: "Cultural Journeys", description: "Immerse yourself in rich cultures and vibrant traditions." },
//   { image: "/auth/Know-Your-Medicines.png", title: "Food & Flavor", description: "Savor the tastes of the world with unique culinary adventures." },
//   { image: "/imgi_38_dlqs6iyqezfblkzohx0t.png", title: "Hidden Gems", description: "Discover secret spots off the beaten path that inspire awe." },
// ];

// interface AuthLayoutProps {
//   type: 'login' | 'signup' | 'otp';
//   onSubmit: () => void;
//   onGoogleLogin: () => void;
//   children: ReactNode;
//   onSwitchAuth?: () => void;
// }

// const AuthLayout: React.FC<AuthLayoutProps> = ({ type, onSubmit, onGoogleLogin, children, onSwitchAuth }) => {
//   const isLogin = type === 'login';
//   const title = isLogin ? 'Login' : type === 'signup' ? 'Sign Up' : 'Enter OTP';
//   const description =
//     isLogin
//       ? 'Get access to your orders, lab tests & doctor consultations'
//       : type === 'signup'
//       ? 'Please enter your Mobile number to receive One Time Password (OTP)'
//       : 'Enter the OTP sent to your mobile number';

//   return (
//     <main>
//       <div className="min-h-[90dvh] flex flex-col md:flex-row px-4 md:px-10 py-6 md:py-8">
//         {/* Carousel */}
//         <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] border-b md:border-b-0 md:border-r border-gray-200 flex justify-center items-center">
//           <div className="w-full max-w-[450px]">
//             <Carousel
//               items={bannerItems}
//               slidesPerViewDesktop={1}
//               slidesPerViewTablet={1}
//               slidesPerViewMobile={1}
//               spaceBetween={0}
//               autoplay
//               loop
//               showPagination
//               showArrows={false}
//               centeredSlides
//               renderItem={(item) => <AuthSlideCard item={item} />}
//             />
//           </div>
//         </div>

//         {/* Form Section */}
//         <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] bg-white flex flex-col md:pt-20 md:pb-6 px-4 md:px-20 items-center mt-6 md:mt-0">
//           <div className="h-full flex flex-col justify-between w-full">
//             <div className="flex flex-col items-center">
//               <h1 className="text-xl md:text-4xl">{title}</h1>
//               <p className="text-gray-500 text-sm md:text-base mt-3 md:mt-6 text-center md:text-start">{description}</p>
//             </div>

//             {/* Form / Inputs */}
//             <div className="mt-4 md:mt-6 flex flex-col w-full">
//               {type !== 'otp' && (
//                 <>
//                   {/* Google login button */}
//                   <button
//                     onClick={onGoogleLogin}
//                     className="w-full text-sm md:text-base border rounded-md px-4 py-1 md:py-2 flex items-center justify-center gap-2 hover:bg-slate-50"
//                   >
//                     <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none">
//                       <path fill="#EA4335" d="M24 9.5c3.7 0 6.3 1.6 7.8 2.9l5.7-5.6C34 3.8 29.5 2 24 2 14.8 2 6.9 7.6 3.3 15.6l6.8 5.3C11.8 15.1 17.4 9.5 24 9.5z" />
//                       <path fill="#34A853" d="M46.5 24c0-1.6-.1-2.8-.4-4H24v7.6h12.8c-.6 3.5-2.9 6.3-6.3 8.2l6.9 5.3C43.4 36.4 46.5 30.7 46.5 24z" />
//                       <path fill="#4A90E2" d="M9.9 29.2C8.7 26.9 8 24.6 8 22s.7-4.9 1.9-7.2L2.8 9.5C.9 13.2 0 17.5 0 22s.9 8.8 2.8 12.5l7.1-5.3z" />
//                       <path fill="#FBBC05" d="M24 46c6.6 0 12.2-2.2 16.3-6l-7.7-6.1C30.8 33.5 27.8 34.9 24 34.9c-6.6 0-12.2-5.6-13.9-12.7L2.1 30.8C4.9 38.4 14.8 46 24 46z" />
//                     </svg>
//                     Continue with Google
//                   </button>
//                   <div className="flex justify-center mt-2 md:mt-4">
//                     <p className="text-sm md:text-base">OR</p>
//                   </div>
//                 </>
//               )}

//               {/* children: phone input / otp */}
//               <div className="mt-2">{children}</div>

//               {/* Submit button */}
//               <button
//                 onClick={onSubmit}
//                 className="w-full bg-primary py-1 md:py-2 text-base md:text-xl lg:text-2xl font-bold rounded-lg text-white mt-4 md:mt-6"
//               >
//                 {type === 'login' ? 'Login' : type === 'signup' ? 'Sign Up' : 'Verify & Continue'}
//               </button>

//               {/* Bottom text (SignUp/Login, T&C, Help) */}
//               {type !== 'otp' && (
//                 <div className="flex flex-col justify-center items-center mt-3 md:mt-6 text-center">
//                   <div className="flex gap-1 font-bold text-sm md:text-base items-center">
//                     <span className="text-gray-600">{isLogin ? 'New on DavaBharti?' : 'Have an account?'}</span>
//                     <button className="text-primary" onClick={onSwitchAuth}>
//                       {isLogin ? 'Sign Up' : 'Login'}
//                     </button>
//                   </div>
//                   <p className="mt-2 md:mt-4 text-[12px] md:text-base text-gray-500">
//                     By {isLogin ? 'logging in' : 'signing up'}, you agree to our <br />
//                     <Link href="#" className="underline">Terms and Conditions</Link> & <Link href="#" className="underline">Privacy Policy</Link>
//                   </p>
//                   {isLogin && (
//                     <button className="mt-2 md:mt-4 text-primary text-sm md:text-base">Need help? Get In Touch</button>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default AuthLayout;

'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import Carousel from '@/components/shared/carousel/Carousel';
import AuthSlideCard from '@/components/shared/card/AuthSlideCard';
import { FcGoogle } from 'react-icons/fc';

export const bannerItems = [
  {
    image: '/auth/Home-Delivery-of-Medicines.png',
    title: 'Free Home delivery',
    description: 'Explore amazing destinations and make unforgettable memories.',
  },
  {
    image: '/auth/Helthcare.png',
    title: 'Adventure Awaits',
    description: 'Gear up for thrilling experiences in every corner of the globe.',
  },
  {
    image: '/auth/Health-Related-Queries.png',
    title: 'Relax and Unwind',
    description: 'Find peace in beautiful landscapes and serene escapes.',
  },
  {
    image: '/auth/imgi_36_ms8c7ad5qcgne2xhdlc3.png',
    title: 'Cultural Journeys',
    description: 'Immerse yourself in rich cultures and vibrant traditions.',
  },
  {
    image: '/auth/Know-Your-Medicines.png',
    title: 'Food & Flavor',
    description: 'Savor the tastes of the world with unique culinary adventures.',
  },
  {
    image: '/imgi_38_dlqs6iyqezfblkzohx0t.png',
    title: 'Hidden Gems',
    description: 'Discover secret spots off the beaten path that inspire awe.',
  },
];

interface AuthLayoutProps {
  type: 'login' | 'signup' | 'otp';
  onSubmit: () => void;
  onGoogleLogin: () => void;
  children: ReactNode;
  onSwitchAuth?: () => void;
  loading?: boolean;
  loadingText?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  type,
  onSubmit,
  onGoogleLogin,
  children,
  onSwitchAuth,
  loading,
  loadingText,
}) => {
  const isLogin = type === 'login';
  const title = isLogin ? 'Login' : type === 'signup' ? 'Sign Up' : 'Enter OTP';
  const description = isLogin
    ? 'Get access to your orders, lab tests & doctor consultations'
    : type === 'signup'
      ? 'Please enter your Mobile number to receive One Time Password (OTP)'
      : 'Enter the OTP sent to your mobile number';

  // OTP timer
  const [timer, setTimer] = useState(90);
  useEffect(() => {
    if (type !== 'otp') return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [type]);

  return (
    <main>
      <div className="min-h-[90dvh] flex flex-col md:flex-row px-4 md:px-10 py-6 md:py-8">
        {/* Carousel */}
        <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] border-b md:border-b-0 md:border-r border-gray-200 flex justify-center items-center">
          <div className="w-full max-w-[500px] h-full flex justify-center">
            <Carousel
              items={bannerItems}
              slidesPerViewDesktop={1}
              slidesPerViewTablet={1}
              slidesPerViewMobile={1}
              spaceBetween={0}
              autoplay
              loop
              showPagination
              showArrows={false}
              centeredSlides
              renderItem={(item) => <AuthSlideCard item={item} />}
            />
          </div>
        </div>

        {/* Form Section */}
        <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh]  flex flex-col md:pt-20 md:pb-6 px-4 md:px-20 items-center mt-6 md:mt-0">
          <div className={`h-full flex flex-col ${type !== 'otp' && 'justify-between'} w-full`}>
            {/* Title & Description */}
            <div className="flex flex-col items-center">
              <h1 className="text-xl md:text-4xl">{title}</h1>
              <p className="text-gray-500 text-sm md:text-base mt-2 md:mt-4 text-center md:text-start">
                {description}
              </p>
            </div>

            {/* Form / Inputs */}
            <div
              className={`flex flex-col w-full mt-8 md:mt-16 ${type === 'otp' ? 'space-y-6 md:space-y-8' : 'space-y-6'}`}
            >
              {/* Google login button for login/signup */}
              {type !== 'otp' && (
                <>
                  <button
                    onClick={onGoogleLogin}
                    className="w-full text-sm md:text-lg border border-gray-300 text-gray-600 rounded-md px-4 py-1 md:py-2 flex items-center justify-center gap-2 hover:bg-slate-50"
                  >
                    <FcGoogle />
                    Continue with Google
                  </button>
                  <div className="flex justify-center mt-2 md:mt-4">
                    <p className="text-sm md:text-base">OR</p>
                  </div>
                </>
              )}

              {/* Children (phone input or OTP inputs) */}
              <div>{children}</div>

              {/* OTP resend */}
              {type === 'otp' && (
                <div className="text-center text-sm md:text-base text-gray-500">
                  {timer > 0 ? (
                    <p>Resend OTP in {timer}s</p>
                  ) : (
                    <button className="text-primary font-bold" onClick={() => setTimer(90)}>
                      Resend OTP
                    </button>
                  )}
                </div>
              )}

              {/* Submit button */}
              {/* Submit button */}
              <button
                onClick={onSubmit}
                disabled={loading}
                className={`w-full bg-primary py-1 md:py-2 text-base md:text-xl lg:text-2xl font-bold rounded-lg text-white flex justify-center items-center gap-2 transition-all ${
                  loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90'
                }`}
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    <span>{loadingText}</span>
                  </>
                ) : (
                  <span>
                    {isLogin ? 'Login' : type === 'signup' ? 'Sign Up' : 'Verify & Continue'}
                  </span>
                )}
              </button>

              {/* Bottom links for login/signup */}
              {type !== 'otp' && (
                <div className="flex flex-col justify-center items-center mt-3 md:mt-6 text-center">
                  <div className="flex gap-1 font-bold text-sm md:text-base items-center">
                    <span className="text-gray-600">
                      {isLogin ? 'New on DavaBharti?' : 'Have an account?'}
                    </span>
                    <button className="text-primary" onClick={onSwitchAuth}>
                      {isLogin ? 'Sign Up' : 'Login'}
                    </button>
                  </div>
                  <p className="mt-2 md:mt-4 text-[12px] md:text-base text-gray-500">
                    By {isLogin ? 'logging in' : 'signing up'}, you agree to our <br />
                    <Link href="#" className="underline">
                      Terms and Conditions
                    </Link>{' '}
                    &{' '}
                    <Link href="#" className="underline">
                      Privacy Policy
                    </Link>
                  </p>
                  {isLogin && (
                    <button className="mt-2 md:mt-4 text-primary text-sm md:text-base">
                      Need help? Get In Touch
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AuthLayout;
