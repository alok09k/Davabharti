'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FaUserCog,
  FaBoxOpen,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaSignOutAlt,
  FaTicketAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { HiChevronRight } from 'react-icons/hi';
import { FaClipboardList } from 'react-icons/fa6';
import { FaUserGroup } from 'react-icons/fa6';
import { useAuth } from '@/features/auth/hook/useAuth';
import { useRouter } from 'next/navigation';

export default function UserSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const menuItems = [
    { icon: <FaUserCog />, label: 'Manage Profiles', href: '/user' },
    { icon: <FaBoxOpen />, label: 'My Orders', href: '/user/orders' },
    { icon: <FaUserGroup />, label: 'Patient', href: '/user/pacient' },
    { icon: <FaMapMarkerAlt />, label: 'Address Book', href: '/user/addresses' },
    { icon: <FaClipboardList />, label: 'Prescription', href: '/user/prescription' },
  ];

  const logOutHandler = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      {/* Header for mobile & tablet */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white shadow-sm border-b">
        <button
          onClick={() => setIsOpen(true)}
          className="text-2xl text-gray-700 hover:text-green-700"
        >
          <FaBars />
        </button>
        <h2 className="font-semibold text-base">My Account</h2>
      </div>

      {/* Overlay for mobile/tablet */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 bg-opacity-40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static  top-0 left-0 h-full lg:h-auto w-64 md:w-72 bg-gray-50 shadow-lg lg:shadow-none transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Close button for mobile/tablet */}
        <div className="flex items-center justify-between p-4 border-b lg:hidden bg-white">
          <h2 className="font-semibold text-base text-gray-800">Menu</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl text-gray-700 hover:text-green-700"
          >
            <FaTimes />
          </button>
        </div>

        {/* Sidebar menu items */}
        <div className="p-4 space-y-3">
          {menuItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border bg-white shadow-sm hover:shadow-md transition duration-200 group
                ${
                  active
                    ? 'border-blue-600 text-primary'
                    : 'border-gray-200 text-gray-700 hover:text-blue-700'
                }`}
                onClick={() => setIsOpen(false)} // close menu on small screens
              >
                <div className="flex items-center gap-3 group-hover:text-blue-700">
                  <span className={`text-xl ${active ? 'text-blue-700' : 'text-blue-600'}`}>
                    {item.icon}
                  </span>
                  <span className="font-medium text-sm sm:text-base">{item.label}</span>
                </div>
                <HiChevronRight
                  className={`${
                    active ? 'text-blue-700' : 'text-blue-500'
                  } group-hover:text-blue-700`}
                />
              </Link>
            );
          })}

          {/* Logout */}
          <button
            type="button"
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition duration-200 text-red-600"
            onClick={logOutHandler}
          >
            <div className="flex items-center gap-3">
              <FaSignOutAlt className="text-lg" />
              <span className="font-medium text-sm sm:text-base">Logout</span>
            </div>
            <HiChevronRight />
          </button>
        </div>
      </aside>
    </>
  );
}
