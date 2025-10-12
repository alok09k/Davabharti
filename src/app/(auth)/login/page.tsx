// "use client"
// import AuthSlideCard from '@/components/shared/card/AuthSlideCard';
// import Carousel from '@/components/shared/carousel/Carousel';
// import Link from 'next/link';
// import React from 'react';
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
//     image: "/imgi_38_dlqs6iyqezfblkzohx0t.png", // fallback
//     title: "Hidden Gems",
//     description: "Discover secret spots off the beaten path that inspire awe.",
//   },
// ];

// function Login() {
//   return <main>
//     < div className='min-h-[90dvh]  flex flex-col md:flex-row  px-4 md:px-10 py-6 md:py-8'>

//       {/* carousel part */}
//      <div className="md:w-1/2 min-h-[40dvh] md:min-h-[90dvh]  border-b md:border-b-0 md:border-r border-gray-200 flex justify-center items-center">
//   <div className="w-full max-w-[450px]">  {/* <- slide wrapper */}
//     <Carousel
//       items={bannerItems}
//       slidesPerViewDesktop={1}
//       slidesPerViewTablet={1}
//       slidesPerViewMobile={1}
//       spaceBetween={0}
//       autoplay={true}
//       loop={true}
//       showPagination={true}
//       showArrows={false}
//       centeredSlides={true}
//       renderItem={(item) => <AuthSlideCard item={item} />}
//     />
//   </div>
// </div>

//       {/* login part */}
//       <div className='md:w-1/2 min-h-[40dvh] md:min-h-[90dvh] bg-white flex flex-col md:pt-20 md:pb-6 px-4 md:px-20 items-center mt-6 md:mt-0 '>

//         <div className='h-full flex flex-col justify-between'>

//           <div className='flex flex-col items-center'>
//             <h1 className='text-xl md:text-4xl '>Login</h1>
//             < p className='text-gray-500 text-sm md:text-base mt-3 md:mt-6 text-center md:text-start'>Get access to your orders, lab tests & doctor consultations</p>

//           </div>

//           <div className=' mt-8 md:mt-0 '>
//             <div>
//               <button

//                 className="w-full text-sm md:text-base border rounded-md px-4 py-1 md:py-2 flex items-center justify-center gap-2 hover:bg-slate-50"
//               >
//                 <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path fill="#EA4335" d="M24 9.5c3.7 0 6.3 1.6 7.8 2.9l5.7-5.6C34 3.8 29.5 2 24 2 14.8 2 6.9 7.6 3.3 15.6l6.8 5.3C11.8 15.1 17.4 9.5 24 9.5z" />
//                   <path fill="#34A853" d="M46.5 24c0-1.6-.1-2.8-.4-4H24v7.6h12.8c-.6 3.5-2.9 6.3-6.3 8.2l6.9 5.3C43.4 36.4 46.5 30.7 46.5 24z" />
//                   <path fill="#4A90E2" d="M9.9 29.2C8.7 26.9 8 24.6 8 22s.7-4.9 1.9-7.2L2.8 9.5C.9 13.2 0 17.5 0 22s.9 8.8 2.8 12.5l7.1-5.3z" />
//                   <path fill="#FBBC05" d="M24 46c6.6 0 12.2-2.2 16.3-6l-7.7-6.1C30.8 33.5 27.8 34.9 24 34.9c-6.6 0-12.2-5.6-13.9-12.7L2.1 30.8C4.9 38.4 14.8 46 24 46z" />
//                 </svg>
//                 Continue with Google
//               </button>
//               <div className='flex justify-center mt-3 md:mt-6'>
//                 <p className='text-sm md:text-base'>OR</p>
//               </div>
//             </div>
//             <div className='mt-3 md:mt-6'>
//               <input
//                 type='text'
//                 placeholder='Enter Your Mobile Number'
//                 className="w-full text-base md:text-xl lg:text-2xl border-b md:border-b-2 border-primary focus:outline-none focus:border-primary active:border-primary text-center md:text-start"
//                 inputMode="numeric"
//                 pattern="[0-9]*"
//                 onInput={(e: React.FormEvent<HTMLInputElement>) => {
//                   const input = e.target as HTMLInputElement;
//                   input.value = input.value.replace(/[^0-9]/g, '');
//                 }}
//               />
//             </div>
//             <button className='w-full bg-primary py-1 md:py-2  text-base md:text-xl lg:text-2xl font-bold rounded-lg text-white mt-6 md:mt-16 '>Login</button>

//             <div className=' flex flex-col justify-center items-center mt-3 md:mt-6'>
//               <div className='flex font-bold text-sm md:text-base '>
//                 <h2 className='text-gray-600  ' >new on DavaBharti?</h2>
//                 <button className='text-primary' >SignUp</button>
//               </div>
//               <p className='mt-3 text-[12px] md:text-base md:mt-6 text-gray-500 text-center'>By logging in, you agree to our <br />
//                 <Link href={"#"} className='underline'>Terms and Conditions</Link> & <Link href={"#"} className='underline'>Privacy Policy</Link></p>
//               <button className=' mt-3 md:mt-6 text-primary text-sm md:text-base'>need help?Get In Touch</button>
//             </div>
//           </div>

//         </div>

//       </div>

//     </div>
//   </main>;
// }

// export default Login;

// pages/auth/login.tsx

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
    >
      {auth.stage === 'phone' && (
        <input
          type="tel"
          inputMode="numeric"
          value={auth.phone}
          onChange={(e) => auth.setPhone(e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
          placeholder="Enter your mobile number"
          className="md:mt-4 w-full border rounded-lg border-gray-300 py-1 text-center text-gray-700  text-base md:text-2xl focus:outline-none focus:border-primary"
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
