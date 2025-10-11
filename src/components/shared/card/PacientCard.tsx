"use client";

import React, { useState, useRef, useEffect } from "react";
import { HiOutlineDotsVertical } from "react-icons/hi";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  contact: string;
  address: string;
}

interface PatientCardProps {
  patient: Patient;
  selected?: boolean;
  onSelect?: (id: string) => void;
  showRadio?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function PatientCard({
  patient,
  selected,
  onSelect,
  showRadio = false,
  onEdit,
  onDelete,
}: PatientCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 🧠 Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`relative border rounded-lg p-4 cursor-pointer transition-all ${
        selected
          ? "border-primary ring-2 ring-primary/30 shadow-sm"
          : "border-gray-200 bg-white hover:border-primary/50"
      }`}
    >
      {/* Core Card Area */}
      <label
        onClick={() => onSelect?.(patient.id)}
        className="flex items-start justify-between gap-3"
      >
        {/* Left: Radio + Info */}
        <div className="flex items-start gap-3">
          {showRadio && (
            <input
              type="radio"
              checked={selected}
              onChange={() => onSelect?.(patient.id)}
              name="patient"
              className="mt-1 accent-primary cursor-pointer"
            />
          )}

          {/* Patient Details */}
          <div>
            <h3 className="text-gray-900 font-medium text-sm sm:text-base">
              {patient.name}
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              {patient.gender}, {patient.age} yrs
            </p>
            <p className="text-gray-500 text-xs mt-1">{patient.contact}</p>
            <p className="text-gray-400 text-xs mt-1">{patient.address}</p>
          </div>
        </div>

        {/* Right: “Selected” Tag */}
        {selected && (
          <span className="text-xs font-medium text-primary border border-primary bg-primary/10 rounded-full px-2 py-0.5">
            Selected
          </span>
        )}
      </label>

      {/* ⋮ Menu Button + Dropdown */}
      <div className="absolute top-3 right-3" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
          className="p-1 rounded-full hover:bg-gray-100 transition"
        >
          <HiOutlineDotsVertical className="w-4 h-4 text-gray-600 cursor-pointer" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-28 bg-white border border-gray-200 rounded-md shadow-md z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(patient.id);
                setMenuOpen(false);
              }}
              className="block w-full text-left text-sm text-gray-700 hover:bg-gray-100 px-3 py-2 cursor-pointer"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(patient.id);
                setMenuOpen(false);
              }}
              className="block w-full text-left text-sm text-red-600 hover:bg-red-50 px-3 py-2 cursor-pointer"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
