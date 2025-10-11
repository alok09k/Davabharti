"use client";

import React from "react";
import Image from "next/image";
import { FiTrash2 } from "react-icons/fi";

interface PrescriptionCardProps {
  id: number | string;
  image: string;
  onDelete: (id: number | string) => void;
}

export default function PrescriptionCard({ id, image, onDelete }: PrescriptionCardProps) {
  return (
    <div
      className="relative group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
    >
      {/* Image */}
      <img
        src={image}
        alt={`Prescription ${id}`}
        width={300}
        height={200}
        className="w-full h-40 sm:h-48 object-cover"
      />

      {/* Hover Delete Button (Desktop only) */}
      <button
        onClick={() => onDelete(id)}
        className="absolute top-2 right-2 bg-white/80 hover:bg-blue-800 hover:text-white text-gray-800 rounded-full p-2 shadow transition-opacity opacity-0 group-hover:opacity-100 sm:opacity-0 cursor-pointer"
      >
        <FiTrash2 className="w-4 h-4" />
      </button>

      {/* Always visible on mobile */}
      <div className="sm:hidden absolute top-2 right-2">
        <button
          onClick={() => onDelete(id)}
          className="bg-white border border-gray-300 text-gray-700 hover:bg-red-600 hover:text-white rounded-full p-2 shadow-sm"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
