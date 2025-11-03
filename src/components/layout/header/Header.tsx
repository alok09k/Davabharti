// 'use client';
// import React, { useState, useEffect } from 'react';
// import { FaRegUser } from 'react-icons/fa';
// import { IoLocation, IoCartOutline } from 'react-icons/io5';
// import { MdOutlineMyLocation } from 'react-icons/md';
// import Image from 'next/image';
// import logo from '@/assets/logo.png';
// import { FiSearch } from 'react-icons/fi';
// import { IoIosArrowDown, IoIosClose } from 'react-icons/io';
// import Link from 'next/link';
// import { useAuth } from '@/features/auth/hook/useAuth';
// import AccountSidebar from './components/AccountSidebar';
// import TopNavbar from './components/TopNavbar';
// import BottomNavBarDesktop from './components/BottomNavBarDesktop';
// import SearchBar from './components/SearchBar';
// import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import { fetchCart } from '@/features/cart/cartThunks';
// import { setToken, getToken } from '@/features/auth/utils/tokenManager';
// import LocationBox from './components/LocationBox';
// import { useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@/store';
// import { useDispatch } from 'react-redux';


// import { useAuthModal } from '@/hooks/useAuthModal';

// import { setShowSidebarOpen } from '@/features/user-profile/userProfileSlice';
// import BottomNavBarMobile from './components/BottomNavBarMobile';
// import { Home } from 'lucide-react';

// function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const { carts } = useSelector((state: RootState) => state.cart);
//   const dispatch = useDispatch<AppDispatch>();

//   const { user, restore } = useAuth();

//   const { openLogin, openSignup } = useAuthModal();

//   const showSidebarOpen = useAppSelector((state) => state.userProfile.showSidebarOpen);


//   useEffect(() => {
//     const token = getToken();
//     if (token && !user) {
//       setToken(token);
//       restore();
//       dispatch(fetchCart());
//     }
//   }, [user, restore]);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const toggleDropdown = (index: any) => {
//     setActiveDropdown(activeDropdown === index ? null : index);
//   };

//   // Category data with dropdown items
//   const categories = [
//     {
//       name: 'Health Resource Center',
//       items: [
//         { id: 1, name: 'All Diseases', href: '/comming-soon' },
//         { id: 2, name: 'All Medicines', href: '/medicines' },
//         { id: 3, name: 'Medicines by Therapeutic Class', href: '/medicines' },
//       ],
//     },
//     {
//       name: 'Hair Care',
//       items: [
//         { id: 4, name: 'Shampoos', href: '/comming-soon' },
//         { id: 5, name: 'Hair Oils', href: '/comming-soon' },
//         { id: 6, name: 'Hair Serums', href: '/comming-soon' },
//         { id: 7, name: 'Dandruff Treatments', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Fitness & Health',
//       items: [
//         { id: 8, name: 'Protein Supplements', href: '/comming-soon' },
//         { id: 9, name: 'Fitness Equipment', href: '/comming-soon' },
//         { id: 10, name: 'Health Monitors', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Sexual Wellness',
//       items: [
//         { id: 11, name: 'Contraceptives', href: '/comming-soon' },
//         { id: 12, name: 'Supplements', href: '/comming-soon' },
//         { id: 13, name: 'Personal Care', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Vitamins & Nutrition',
//       items: [
//         { id: 14, name: 'Multivitamins', href: '/comming-soon' },
//         { id: 15, name: 'Vitamin C', href: '/comming-soon' },
//         { id: 16, name: 'Vitamin D', href: '/comming-soon' },
//         { id: 17, name: 'Mineral Supplements', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Supports & Braces',
//       items: [
//         { id: 18, name: 'Knee Supports', href: '/comming-soon' },
//         { id: 19, name: 'Back Braces', href: '/comming-soon' },
//         { id: 20, name: 'Wrist Supports', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Immunity Boosters',
//       items: [
//         { id: 21, name: 'Ayurvedic Immunity', href: '/comming-soon' },
//         { id: 22, name: 'Vitamin C Supplements', href: '/comming-soon' },
//         { id: 23, name: 'Herbal Tonics', href: '/comming-soon' },
//       ],
//     },
//     {
//       name: 'Homeopathy',
//       items: [
//         { id: 24, name: 'Common Remedies', href: '/comming-soon' },
//         { id: 25, name: 'Specialty Medicines', href: '/comming-soon' },
//         { id: 26, name: 'Consultation', href: '/comming-soon' },
//       ],
//     },
//   ];

//   const serviceMenuItems = [
//     {
//       name: <Home className='text-primary font-bold hidden md:block'/>,
//       href: '/',
//     },
//     {
//       name: 'Medicines',
//       href: '/medicines',
//     },
//     {
//       name: 'Diagnostics',
//       href: '/comming-soon',
//     },
//     {
//       name: 'Doctors',
//       href: '/comming-soon',
//     },
//     {
//       name: 'Health Insight ',
//       href: '/blogs',
//     },
//     {
//       name: 'Become a Partner',
//       href: '/comming-soon',
//     },
//   ];

//   return (
//     <>
//       {/* Top Navbar - Always visible */}
//       <TopNavbar />

//       {/* Mobile Header - Always visible search bar */}
//       <div className="w-full bg-white border-b border-gray-200  md:hidden sticky top-0 z-30">
//         <header>
//           <div className="flex items-center justify-between p-4">
//             {/* Hamburger Menu Button */}
//             <button
//               onClick={toggleMenu}
//               type="button"
//               className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none"
//               aria-label="Open menu"
//             >
//               {isMenuOpen ? (
//                 <IoIosClose className="w-6 h-6" />
//               ) : (
//                 <svg
//                   className="w-6 h-6"
//                   fill="none"
//                   viewBox="0 0 17 14"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     stroke="currentColor"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M1 1h15M1 7h15M1 13h15"
//                   />
//                 </svg>
//               )}
//             </button>

//             {/* Logo */}
//             <Link href="/">
//               <Image src={logo} alt="Logo" className="h-8 w-auto cursor-pointer" />
//             </Link>

//             {/* Login and Cart */}
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-3">
//                 {user ? (
//                   <div
//                     className="flex items-center gap-2 cursor-pointer"
//                     onClick={() => dispatch(setShowSidebarOpen(true))} // ✅ works on entire area
//                   >
//                     <AccountSidebar />
//                   </div>
//                 ) : (
//                   <button onClick={() => openLogin()}>
//                     <div className="flex items-center gap-2">
//                       <FaRegUser className="text-xl text-gray-700" />
//                       <span className="text-sm text-gray-700">Login</span>
//                     </div>
//                   </button>
//                 )}
//               </div>
//               <Link href="/cart" className="flex items-center gap-1 hover:text-blue-600">
//                 <IoCartOutline className="text-xl" />

//                  {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
//                       <span className="absolute top-4 right-1 sm:-top-5 sm:right-0 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
//                         {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
//                       </span>
//                     ) : (
//                       <></>
//                     )}
//               </Link>
//             </div>
//           </div>

//           {/* Mobile Search Bar - Always visible on mobile */}
//           <div className="px-4 pb-4">
//             <SearchBar />
//           </div>
//         </header>
//       </div>

//       {/* Mobile Menu - Slides in from side */}
//       {isMenuOpen && (
//         <div className="fixed inset-0 z-50 bg-white md:hidden mt-32 overflow-y-auto">
//           <div className="p-4 space-y-6">
//             {/* Location Section */}
//             <div className="flex items-center gap-2 bg-gray-100 px-3 py-3 rounded-md">
//               <IoLocation className="text-gray-600" />
//               <input
//                 type="text"
//                 className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500"
//                 placeholder="Enter location"
//               />
//               <MdOutlineMyLocation className="text-gray-600" />
//             </div>

//             {/* Service Menu Items */}
//             <div>
//               <h3 className="font-semibold text-gray-900 mb-3">Services</h3>
//               <ul className="space-y-2">
//                 {serviceMenuItems.map((item, index) => (
//                   <li key={index} className="py-2 px-3 text-gray-700 border-b border-gray-100">
//                     <Link href={item.href} onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Categories Section with Dropdowns */}
//             {/* <div>
//               <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
//               <ul className="space-y-2">
//                 {categories.map((category, index) => (
//                   <li key={index} className="text-gray-700 border-b border-gray-100">
//                     <button
//                       onClick={() => toggleDropdown(index)}
//                       className="w-full py-2 px-3 flex justify-between items-center hover:bg-gray-50"
//                     >
//                       {category.name}
//                       <IoIosArrowDown
//                         className={`h-4 w-4 text-gray-400 transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`}
//                       />
//                     </button>
//                     {activeDropdown === index && (
//                       <ul className="ml-4 bg-gray-50 rounded-md mt-1">
//                         {category.items.map((item, itemIndex) => (
//                           <li
//                             key={itemIndex}
//                             className="py-2 px-3 text-gray-600 border-b border-gray-100 last:border-b-0"
//                           >
//                             {item}
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </div> */}
//             {/* <div>
//               <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
//               <ul className="space-y-2">
//                 {categories.map((category, index) => (
//                   <li key={category.name} className="text-gray-700 border-b border-gray-100">
//                     <button
//                       onClick={() => toggleDropdown(index)}
//                       className="w-full py-2 px-3 flex justify-between items-center hover:bg-gray-50"
//                     >
//                       {category.name}
//                       <IoIosArrowDown
//                         className={`h-4 w-4 text-gray-400 transition-transform ${activeDropdown === index ? 'rotate-180' : ''
//                           }`}
//                       />
//                     </button>

//                     {activeDropdown === index && (
//                       <ul className="ml-4 bg-gray-50 rounded-md mt-1">
//                         {category.items.map((item) => (
//                           <li
//                             key={item.id}
//                             className="py-2 px-3 text-gray-600 border-b border-gray-100 last:border-b-0"
//                           >
//                             <a href={item.href} className="block hover:text-gray-900">
//                               {item.name}
//                             </a>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </div> */}
//             <BottomNavBarMobile />
//           </div>
//         </div>
//       )}

//       {/* Desktop Layout - Hidden on mobile */}

//       <div className="hidden md:block sticky top-0 z-30">
//         <header>
//           {/* Service Navbar */}
//           <div className="w-full bg-white border-b border-gray-200">
//             <div className="flex flex-wrap items-center justify-center gap-10 mx-auto max-w-screen-xl px-4 py-3">
//               {/* Left Section - Service Menu Items */}
//               <div className="items-center justify-center font-medium w-full md:flex md:w-auto ">
//                 <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-medium">
//                   {serviceMenuItems.map((item, index) => (
//                     <li
//                       key={index}
//                       className={`block text-sm sm:text-base px-2 sm:px-3 cursor-pointer rounded-sm transition-colors 
//               ${item.name === 'Become a Partner'
//                           ? 'text-primary font-semibold'
//                           : 'text-gray-900 hover:text-primary'
//                         }`}
//                     >
//                       <Link href={item.href}>{item.name}</Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Right Section - Quick Order Button */}
//               <div className="hidden md:flex">
//                 <Link
//                   href="/select-prescription"
//                   className="inline-flex items-center gap-2 bg-primary text-white text-sm sm:text-base font-medium px-4 sm:px-3 py-2 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition"
//                 >
//                   ⚡ Quick Order
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* MainNavbar*/}
//           <div className="w-full border-b border-gray-200 bg-white text-black">
//             <div className="max-w-8xl mx-auto flex items-center justify-between gap-5 px-4 sm:px-6 lg:px-20 py-3 relative">
//               {/* Left Section */}
//               <div className="flex items-center gap-4">
//                 <Link href="/">
//                   <Image src={logo} alt="Logo" className="h-16 sm:h-14 w-auto cursor-pointer" />
//                 </Link>
//                 <div className="hidden sm:block w-px h-8 bg-gray-300" />
//                 <div className="hidden sm:flex">
//                   <LocationBox />
//                 </div>
//               </div>

//               {/* Search bar */}
//               <div className="flex flex-1 items-center">
//                 <SearchBar />


//               </div>

//               {/* Right Section */}
//               <div className="flex items-center gap-6 text-sm sm:text-base">
//                 {/* 👤 User Section */}
//                 {user ? (
//                   // ✅ Show custom component (placeholder for now)
//                   <div
//                     className="flex items-center gap-2 cursor-pointer"
//                     onClick={() => dispatch(setShowSidebarOpen(true))} // ✅ works on entire area
//                   >
//                     <AccountSidebar />
//                   </div>
//                 ) : (
//                   // 🚪 Show Login link if no user
//                   <button onClick={() => openLogin()}>
//                     <div className="flex items-center gap-2">
//                       <FaRegUser className="text-xl text-gray-700" />
//                       <span className="text-sm text-gray-700">Login</span>
//                     </div>
//                   </button>
//                 )}

//                 {/* 🛒 Cart Section */}
//                 <Link href="/cart" className="flex items-center gap-1 hover:text-blue-600 relative">
//                   <div className="relative">
//                     {/* Cart Icon */}
//                     <IoCartOutline className="text-xl sm:text-3xl" />

//                     {/* Rounded Full Badge */}

//                     {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
//                       <span className="absolute -top-1 -right-2 sm:-top-1.5 sm:-right-2.5 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
//                         {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
//                       </span>
//                     ) : (
//                       <></>
//                     )}
//                   </div>

//                   {/* Label */}
//                   <span className="hidden sm:inline">Cart</span>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </header>
//       </div>

//       {/* Desktop Categories Navbar */}
//       <BottomNavBarDesktop />
//     </>

//     //  <>
//     //   <div className='h-6 w-full bg-primary'></div>
//     //   <header className='sticky top-0 z-30'>
//     //   <div className='h-10 w-full bg-red-500 '></div>
//     //   <div className='h-12 w-full bg-green-600 '></div>
//     //    </header>
//     //   <div className='h-8 w-full bg-primary'></div>
//     //  </>
//   );
// }

// export default Header;


'use client';
import React, { useState, useEffect } from 'react';
import { FaRegUser } from 'react-icons/fa';
import { IoLocation, IoCartOutline } from 'react-icons/io5';
import { MdOutlineMyLocation } from 'react-icons/md';
import Image from 'next/image';
import logo from '@/assets/logo.png';
import { FiSearch } from 'react-icons/fi';
import { IoIosArrowDown, IoIosClose } from 'react-icons/io';
import Link from 'next/link';
import { useAuth } from '@/features/auth/hook/useAuth';
import AccountSidebar from './components/AccountSidebar';
import TopNavbar from './components/TopNavbar';
import BottomNavBarDesktop from './components/BottomNavBarDesktop';
import SearchBar from './components/SearchBar';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCart } from '@/features/cart/cartThunks';
import { setToken, getToken } from '@/features/auth/utils/tokenManager';
import LocationBox from './components/LocationBox';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store';
import { useDispatch } from 'react-redux';
import { useAuthModal } from '@/hooks/useAuthModal';
import { setShowSidebarOpen } from '@/features/user-profile/userProfileSlice';
import BottomNavBarMobile from './components/BottomNavBarMobile';
import { Home } from 'lucide-react';
import { CiGlobe } from "react-icons/ci";
import ToolTip from '@/components/ui/ToolTip';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { carts } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  const { user, restore } = useAuth();
  const { openLogin, openSignup } = useAuthModal();

  const showSidebarOpen = useAppSelector((state) => state.userProfile.showSidebarOpen);

  useEffect(() => {
    const token = getToken();
    if (token && !user) {
      setToken(token);
      restore();
      dispatch(fetchCart());
    }
  }, [user, restore]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (index: any) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // ✅ Handle Quick Order click with auth check
  const handleQuickOrderClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      openLogin('/select-prescription'); // Pass the intended destination
    }
    // If user is logged in, the normal Link behavior will work
  };

  // ✅ Handle Cart click with auth check
  const handleCartClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      openLogin('/cart'); // Pass the intended destination
    }
    // If user is logged in, the normal Link behavior will work
  };

  // Category data with dropdown items
  const categories = [
    {
      name: 'Health Resource Center',
      items: [
        { id: 1, name: 'All Diseases', href: '/comming-soon' },
        { id: 2, name: 'All Medicines', href: '/medicines' },
        { id: 3, name: 'Medicines by Therapeutic Class', href: '/medicines' },
      ],
    },
    // ... rest of your categories
  ];

  const serviceMenuItems = [
    {
<<<<<<< HEAD
      name: <Home className='text-primary font-bold hidden md:block' />,
      href: '/',
    },
    {
=======
>>>>>>> 9f28612 (fixed ui/ux issue)
      name: 'Medicines',
      href: '/',
    },
    {
      name: 'Diagnostics',
      href: '/diagnostics',
    },
    {
      name: 'Doctors',
      href: '/doctors',
    },
    {
      name: 'Health Insight ',
      href: '/blogs',
    },
    {
      name: 'Become a Partner',
      href: '/becomeapartner',
    },
  ];

  return (
    <>
      {/* Top Navbar - Always visible */}
      <TopNavbar />

      {/* Mobile Header - Always visible search bar */}
      <div className="w-full bg-white border-b border-gray-200 lg:hidden  sticky top-0 z-30">
        <header>
          <div className="flex items-center justify-between p-4">
            {/* Hamburger Menu Button */}
            <button
              onClick={toggleMenu}
              type="button"
              className="p-2 text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none"
              aria-label="Open menu"
            >
              {isMenuOpen ? (
                <IoIosClose className="w-6 h-6" />
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 17 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              )}
            </button>

            {/* Logo */}
            <Link href="/">
              <Image src={logo} alt="Logo" className="h-8 w-auto cursor-pointer" />
            </Link>

            {/* Login and Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {user ? (
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => dispatch(setShowSidebarOpen(true))}
                  >
                    <AccountSidebar />
                  </div>
                ) : (
                  <button onClick={() => openLogin()}>
                    <div className="flex items-center gap-2">
                      <FaRegUser className="text-xl text-gray-700" />
                      <span className="text-sm text-gray-700">Login</span>
                    </div>
                  </button>
                )}
              </div>

              {/* ✅ Updated Cart with auth check */}
              {user ? (
                <Link href="/cart" className="flex items-center gap-1 hover:text-blue-600 relative">
                  <div className="relative">
                    <IoCartOutline className="text-xl" />
                    {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
                      <span className="absolute -top-3 -right-3 sm:-top-5 sm:right-0 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
                        {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
                      </span>
                    ) : null}
                  </div>
                </Link>
              ) : (
                <button
                  onClick={handleCartClick}
                  className="flex items-center gap-1 hover:text-blue-600 relative"
                >
                  <div className="relative">
                    <IoCartOutline className="text-xl" />
                    {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
                      <span className="absolute top-4 right-1 sm:-top-5 sm:right-0 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
                        {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
                      </span>
                    ) : null}
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Search Bar - Always visible on mobile */}
          <div className="px-4 pb-4">
            <SearchBar />
          </div>
        </header>
      </div>

      {/* Mobile Menu - Slides in from side */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden  overflow-y-auto">
          {/* Logo */}
          <Link href="/" className="flex justify-center pt-5">
            <Image src={logo} alt="Logo" className="h-8 w-auto cursor-pointer" />
          </Link>
          <div className="flex justify-end p-4 absolute z-50 right-0 top-1 ">
            <IoIosClose
              className="w-8 h-8 text-gray-700  transition-transform hover:rotate-90"
              onClick={toggleMenu}
            />
          </div>
          <div className="p-4 space-y-6">
            {/* Location Section */}
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition">
              <LocationBox />
            </div>


            {/* Service Menu Items */}
            <div>
              <h3 className="font-semibold text-gray-900 ">Services</h3>
              <ul className="space-y-2">
                {serviceMenuItems.map((item, index) => (
                  <li key={index} className="py-2 px-3 text-gray-700 border-b border-gray-100">
                    <Link href={item.href} onClick={() => setIsMenuOpen(false)}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Order Button in Mobile Menu */}
            <div className="pt-4">
              {user ? (
                <Link
                  href="/select-prescription"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm font-medium px-4 py-3 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ⚡ Quick Order
                </Link>
              ) : (
                <button
                  onClick={(e) => {
                    handleQuickOrderClick(e);
                    setIsMenuOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm font-medium px-4 py-3 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition w-full"
                >
                  ⚡ Quick Order
                </button>
              )}
            </div>

            <BottomNavBarMobile />
          </div>
        </div>
      )}

      {/* Desktop Layout - Hidden on mobile */}
      <div className="hidden lg:block sticky top-0 z-30">
        <header>
          {/* Service Navbar */}
          <div className="w-full bg-white border-b border-gray-200">
            <div className="flex flex-wrap items-center justify-center gap-10 mx-auto max-w-screen-xl px-4 py-3">
              {/* Left Section - Service Menu Items */}
              <div className="items-center justify-center font-medium w-full md:flex md:w-auto ">
                <Link href="/"><Home className='mr-8' /></Link>
                <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-medium">
<<<<<<< HEAD
                  {serviceMenuItems.map((item, index) => (
                    <li
                      key={index}
                      className={`block text-sm sm:text-base px-2 sm:px-3 cursor-pointer rounded-sm transition-colors 
              ${item.name === 'Become a Partner'
                          ? 'text-primary font-semibold'
                          : 'text-gray-900 hover:text-primary'
                        }`}
                    >
                      <Link href={item.href}>{item.name}</Link>
                    </li>
                  ))}
=======
                  {serviceMenuItems.map((item, index) => {
                    const tooltipId = `tooltip-${index}`;

                    // ✅ check if current route matches or starts with the item href
                    const isActive =
                      pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                    return (
                      <li
                        key={index}
                        className={`block text-sm sm:text-base px-2 sm:px-3 cursor-pointer rounded-sm transition-colors ${isActive
                            ? "text-primary font-semibold "
                            : "text-gray-900 hover:text-primary"
                          }`}
                      >
                        <Link
                          href={item.href}
                          data-tooltip-id={tooltipId}
                          data-tooltip-content={`Go to ${item.name}`}
                        >
                          {item.name}
                        </Link>

                        <ToolTip id={tooltipId} content={`Go to ${item.name}`} />
                      </li>
                    );
                  })}
>>>>>>> 9f28612 (fixed ui/ux issue)
                </ul>
              </div>

              {/* Right Section - Quick Order Button */}
              <div className="hidden lg:flex">
                {user ? (
                  <Link
                    href="/select-prescription"
                    className="inline-flex items-center gap-2 bg-primary text-white text-sm sm:text-base font-medium px-4 sm:px-3 py-2 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition"
                  >
                    ⚡ Quick Order
                  </Link>
                ) : (
                  <button
                    onClick={handleQuickOrderClick}
                    className="inline-flex items-center gap-2 bg-primary text-white text-sm sm:text-base font-medium px-4 sm:px-3 py-2 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition"
                  >
                    ⚡ Quick Order
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* MainNavbar*/}
          <div className="w-full border-b border-gray-200 bg-white text-black">
            <div className="max-w-8xl mx-auto flex items-center justify-between gap-5 px-4 sm:px-6 lg:px-20 py-3 relative">
              {/* Left Section */}
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Image src={logo} alt="Logo" className="h-16 sm:h-14 w-auto cursor-pointer" />
                </Link>
                <div className="hidden sm:block w-px h-8 bg-gray-300" />
                <div className="hidden sm:flex">
                  <LocationBox />
                </div>
              </div>

              {/* Search bar */}
              <div className="flex flex-1 items-center">
                <SearchBar />
              </div>

              {/* Right Section */}
              <div className="flex items-center gap-6 text-sm sm:text-base">
                {/* 👤 User Section */}
                {user ? (
                  <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => dispatch(setShowSidebarOpen(true))}
                  >
                    <AccountSidebar />
                  </div>
                ) : (
                  <button onClick={() => openLogin()}>
                    <div className="flex items-center gap-2">
                      <FaRegUser className="text-xl text-gray-700" />
                      <span className="text-sm text-gray-700">Login</span>
                    </div>
                  </button>
                )}

                {/* 🛒 Cart Section */}
                {user ? (
                  <Link href="/cart" className="flex items-center gap-1 hover:text-blue-600 relative">
                    <div className="relative">
                      <IoCartOutline className="text-xl sm:text-3xl" />
                      {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
                        <span className="absolute -top-1 -right-2 sm:-top-1.5 sm:-right-2.5 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
                          {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
                        </span>
                      ) : null}
                    </div>
                    <span className="hidden sm:inline">Cart</span>
                  </Link>
                ) : (
                  <button
                    onClick={handleCartClick}
                    className="flex items-center gap-1 hover:text-blue-600 relative"
                  >
                    <div className="relative">
                      <IoCartOutline className="text-xl sm:text-3xl" />
                      {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0) > 0 ? (
                        <span className="absolute -top-1 -right-2 sm:-top-1.5 sm:-right-2.5 bg-primary text-white text-[10px] sm:text-xs font-semibold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full">
                          {carts.map((cart) => cart.items.length).reduce((a, b) => a + b, 0)}
                        </span>
                      ) : null}
                    </div>
                    <span className="hidden sm:inline">Cart</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Desktop Categories Navbar */}
      <BottomNavBarDesktop />
    </>
  );
}

export default Header;