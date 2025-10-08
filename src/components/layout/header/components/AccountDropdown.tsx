"use client";
import { useState, useRef, useEffect } from "react";
import {
  FaRegUser,
  FaUserCircle,
  FaHeart,
  FaShoppingBag,
  FaMapMarkedAlt,
  FaBell,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";

export default function AccountSidebar() {
  const [open, setOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close sidebar on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    else document.removeEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center justify-center text-gray-700 hover:text-blue-600 transition"
      >
        <FaRegUser className="text-xl sm:text-2xl" />
      </button>

      {/* Transparent Overlay */}
      {open && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-sm z-40 transition-opacity"></div>
      )}

      {/* Sidebar Drawer */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <FaUserCircle className="w-10 h-10 text-gray-700" />
            <div>
              <p className="font-semibold text-gray-800">John Doe</p>
              <p className="text-sm text-gray-500">john@example.com</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <IoClose className="text-2xl text-gray-600" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex flex-col justify-between h-[calc(100%-4rem)] overflow-y-auto">
          <div className="p-5 space-y-2">
            <a
              href="/user"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaRegUser className="text-gray-500" /> My Profile
            </a>
            <a
              href="/user/orders"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaShoppingBag className="text-gray-500" /> Orders
            </a>
            <a
              href="/wishlist"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaHeart className="text-gray-500" /> Wishlist
            </a>
            <a
              href="/user/addresses"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaMapMarkedAlt className="text-gray-500" /> My Addresses
            </a>
            <a
              href="/notifications"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaBell className="text-gray-500" /> Notifications
            </a>
            <a
              href="/settings"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaCog className="text-gray-500" /> Account Settings
            </a>
            <a
              href="/help"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
            >
              <FaQuestionCircle className="text-gray-500" /> Need Help?
            </a>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-200 p-5">
            <button
              type="button"
              className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-red-500 font-semibold hover:bg-red-50 transition"
              onClick={() => alert("Logged out")}
            >
              <FaSignOutAlt className="text-lg" /> Log Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
