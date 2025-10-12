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
import { BsBoxSeam } from 'react-icons/bs';
import { useAuth } from '@/features/auth/hook/useAuth';
import { getToken, setToken } from '@/features/auth/utils/tokenManager';
import AccountDropdown from './components/AccountDropdown';
import { usePathname } from 'next/navigation';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { user, restore, loading } = useAuth();
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const token = getToken();
    console.log('token', token);
    if (token) {
      setToken(token);
      restore();
    }
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (index: any) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // Category data with dropdown items
  const categories = [
    {
      name: 'Health Resource Center',
      items: ['All Diseases', 'All Medicines', 'Medicines by Therapeutic Class'],
    },
    {
      name: 'Hair Care',
      items: ['Shampoos', 'Hair Oils', 'Hair Serums', 'Dandruff Treatments'],
    },
    {
      name: 'Fitness & Health',
      items: ['Protein Supplements', 'Fitness Equipment', 'Health Monitors'],
    },
    {
      name: 'Sexual Wellness',
      items: ['Contraceptives', 'Supplements', 'Personal Care'],
    },
    {
      name: 'Vitamins & Nutrition',
      items: ['Multivitamins', 'Vitamin C', 'Vitamin D', 'Mineral Supplements'],
    },
    {
      name: 'Supports & Braces',
      items: ['Knee Supports', 'Back Braces', 'Wrist Supports'],
    },
    {
      name: 'Immunity Boosters',
      items: ['Ayurvedic Immunity', 'Vitamin C Supplements', 'Herbal Tonics'],
    },
    {
      name: 'Homeopathy',
      items: ['Common Remedies', 'Specialty Medicines', 'Consultation'],
    },
  ];

  const serviceMenuItems = [
    {
      name: 'Medicines',
      href: '/medicines',
    },
    {
      name: 'Diagnostics',
      href: '#',
    },
    {
      name: 'Doctors',
      href: '#',
    },
    {
      name: 'Health Insight ',
      href: '#',
    },
    {
      name: 'Become a Partner',
      href: '#',
    },
  ];

  return (
    <header>
      {/* Top Navbar - Always visible */}
      {isHomePage && (
        <div className="w-full bg-primary text-white">
          <div className="max-w-8xl mx-auto items-center justify-center px-3 sm:px-6 py-2 gap-2 sm:gap-0">
            <h3 className="text-center text-xs md:text-lg">
              Exclusive Online Offer: Get Upto 10% Off + Extra 15% Savings on Medicines & Healthcare
              Products
            </h3>
          </div>
        </div>
      )}

      {/* Mobile Header - Always visible search bar */}
      <div className="w-full bg-white border-b border-gray-200  md:hidden">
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
            <Link href="#" className="flex items-center gap-1 hover:text-blue-600">
              {user ? <AccountDropdown /> : <FaRegUser className="text-xl text-gray-700" />}
            </Link>
            <a href="#" className="flex items-center gap-1 hover:text-blue-600">
              <IoCartOutline className="text-xl" />
            </a>
          </div>
        </div>

        {/* Mobile Search Bar - Always visible on mobile */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
            <FiSearch className="text-gray-600" />
            <input
              type="text"
              className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500"
              placeholder="Search for Medicine"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu - Slides in from side */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white md:hidden mt-32 overflow-y-auto">
          <div className="p-4 space-y-6">
            {/* Location Section */}
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-3 rounded-md">
              <IoLocation className="text-gray-600" />
              <input
                type="text"
                className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500"
                placeholder="Enter location"
              />
              <MdOutlineMyLocation className="text-gray-600" />
            </div>

            {/* Service Menu Items */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Services</h3>
              <ul className="space-y-2">
                {serviceMenuItems.map((item, index) => (
                  <li key={index} className="py-2 px-3 text-gray-700 border-b border-gray-100">
                    <Link href={item.href}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories Section with Dropdowns */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category, index) => (
                  <li key={index} className="text-gray-700 border-b border-gray-100">
                    <button
                      onClick={() => toggleDropdown(index)}
                      className="w-full py-2 px-3 flex justify-between items-center hover:bg-gray-50"
                    >
                      {category.name}
                      <IoIosArrowDown
                        className={`h-4 w-4 text-gray-400 transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {activeDropdown === index && (
                      <ul className="ml-4 bg-gray-50 rounded-md mt-1">
                        {category.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="py-2 px-3 text-gray-600 border-b border-gray-100 last:border-b-0"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Layout - Hidden on mobile */}
      <div className="hidden md:block">
        {/* Service Navbar */}
        <div className="w-full bg-white border-b border-gray-200">
          <div className="flex flex-wrap items-center justify-center gap-10 mx-auto max-w-screen-xl px-4 py-3">
            {/* Left Section - Service Menu Items */}
            <div className="items-center justify-center font-medium w-full md:flex md:w-auto ">
              <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-medium">
                {serviceMenuItems.map((item, index) => (
                  <li
                    key={index}
                    className={`block text-sm sm:text-base px-2 sm:px-3 cursor-pointer rounded-sm transition-colors 
              ${
                item.name === 'Become a Partner'
                  ? 'text-primary font-semibold'
                  : 'text-gray-900 hover:text-primary'
              }`}
                  >
                    <Link href={item.href}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Section - Quick Order Button */}
            <div className="hidden md:flex">
              <Link
                href="/select-prescription"
                className="inline-flex items-center gap-2 bg-primary text-white text-sm sm:text-base font-medium px-4 sm:px-3 py-2 rounded-md shadow-sm hover:shadow-md hover:opacity-95 transition"
              >
                ⚡ Quick Order
              </Link>
            </div>
          </div>
        </div>

        {/* MainNavbar*/}
        <div className="w-full border-b border-gray-200 bg-white text-black">
          <div className="max-w-8xl mx-auto flex items-center justify-between gap-5 px-4 sm:px-6 lg:px-20 py-3 relative">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <Link href="/">
                <Image
                  src={logo}
                  alt="Logo"
                  className="h-16 sm:h-14 w-auto cursor-pointer"
                  onClick={() => clickHandler()}
                />
              </Link>
              <div className="hidden sm:block w-px h-8 bg-gray-300" />
              <div className="hidden sm:flex items-center gap-2 bg-gray-200 px-3 py-2 rounded-md w-48 sm:w-64 ">
                <IoLocation className="text-gray-600 cursor-pointer text-xl" />
                <input
                  type="text"
                  className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
                  placeholder="Enter location"
                />
                <MdOutlineMyLocation className="text-gray-600 cursor-pointer text-xl" />
              </div>
            </div>

            {/* Search bar */}
            <div className="flex flex-1 items-center">
              <div className="flex flex-1 items-center gap-2 bg-gray-200 px-3 py-2 rounded-md">
                <FiSearch className="text-gray-600 text-xl" />
                <input
                  type="text"
                  className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 py-1"
                  placeholder="Search for Medicine"
                />
              </div>
              <button className="bg-primary p-3 rounded-md ml-2 cursor-pointer">
                <FiSearch className="text-white text-xl" />
              </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6 text-sm sm:text-base">
              {/* 👤 User Section */}
              {user ? (
                // ✅ Show custom component (placeholder for now)
                <div className="flex items-center gap-2 cursor-pointer">
                  <AccountDropdown />
                </div>
              ) : (
                // 🚪 Show Login link if no user
                <Link href="/login" className="flex items-center gap-1 hover:text-blue-600">
                  <FaRegUser className="text-xl sm:text-2xl text-gray-700" />
                  <span className="hidden sm:inline">Login</span>
                </Link>
              )}

              {/* 🛒 Cart Section */}
              <Link href="/cart" className="flex items-center gap-1 hover:text-blue-600">
                <IoCartOutline className="text-xl sm:text-3xl" />
                <span className="hidden sm:inline">Cart</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Categories Navbar */}
        {isHomePage && (
          <div className="hidden md:block bg-white border-b shadow-sm  ">
            <div className=" mx-auto px-4">
              <div className="flex items-center justify-center space-x-6 ">
                {categories.map((category, index) => (
                  <div key={index} className="relative group py-4 flex-shrink-0">
                    {/* Category Name */}
                    <div className="flex items-center text-gray-800 font-medium text-md gap-1 whitespace-nowrap cursor-pointer hover:text-blue-600">
                      {category.name} <IoIosArrowDown className="h-3 w-3" />
                    </div>

                    {/* Dropdown Content BELOW category */}
                    <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 py-2 z-50 border border-gray-200">
                      {category.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
