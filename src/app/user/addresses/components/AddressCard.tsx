"use client";
import { useState, useRef, useEffect } from "react";
import { HiDotsVertical } from "react-icons/hi";

export interface Address {
  id: number;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  tag: string;
}

interface Props {
  data: Address;
  onEdit: (address: Address) => void;
  onDelete: (id: number) => void;
}

export default function AddressCard({ data, onEdit, onDelete }: Props) {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // ✅ Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="relative flex justify-between items-start border border-gray-200 bg-white rounded-md p-4 hover:shadow-sm transition"
      ref={menuRef}
    >
      <div>
        <span className="inline-block text-xs bg-gray-100 text-gray-700 font-semibold px-2 py-0.5 rounded mb-2 uppercase">
          {data.tag}
        </span>

        <div className="text-gray-900 font-semibold text-sm sm:text-base">
          {data.name}{" "}
          <span className="font-bold text-gray-700">{data.phone}</span>
        </div>

        <div className="text-gray-700 text-sm mt-1 leading-relaxed">
          {data.address}, {data.city}, {data.state} –{" "}
          <span className="font-semibold">{data.pincode}</span>
        </div>
      </div>

      {/* Options menu (3 dots) */}
      <div className="relative">
        <button
          className="text-gray-500 hover:text-gray-700 p-2"
          onClick={() => setOpenMenu((prev) => !prev)}
        >
          <HiDotsVertical className="w-5 h-5" />
        </button>

        {/* Dropdown menu */}
        {openMenu && (
          <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-md z-20 animate-fadeIn">
            <button
              onClick={() => {
                setOpenMenu(false);
                onEdit(data);
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
               Edit
            </button>
            <button
              onClick={() => {
                setOpenMenu(false);
                onDelete(data.id);
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer "
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
