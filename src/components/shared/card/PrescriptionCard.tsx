'use client';

import React, { useState } from 'react';
import { FiTrash2, FiX } from 'react-icons/fi';

interface PrescriptionCardProps {
  id: number | string;
  image: string;
  onDelete: (id: number | string) => void;
}

export default function PrescriptionCard({ id, image, onDelete }: PrescriptionCardProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      {/* --- Thumbnail Card --- */}
      <div
        className="relative group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer"
        onClick={() => setIsPreviewOpen(true)}
      >
        <img
          src={image}
          alt={`Prescription ${id}`}
          width={300}
          height={200}
          className="w-full h-40 sm:h-48 object-contain"
        />

        {/* Hover Delete Button (Desktop) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          className="absolute top-2 right-2 bg-white/80 hover:bg-red-600 hover:text-white text-gray-800 rounded-full p-2 shadow transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>

        {/* Always visible on mobile */}
        <div className="sm:hidden absolute top-2 right-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            className="bg-white border border-gray-300 text-gray-700 hover:bg-red-600 hover:text-white rounded-full p-2 shadow-sm"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* --- Image Preview Modal --- */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex justify-center items-center p-4"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="relative bg-white rounded-md p-5 overflow-hidden shadow-lg max-w-3xl w-full sm:w-4/5 md:w-2/3 lg:w-1/2"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsPreviewOpen(false)}
              className="absolute top-2 right-2 bg-gray-200 cursor-pointer text-gray-700  hover:bg-red-600 hover:text-white rounded-full p-2 shadow-md"
            >
              <FiX className="w-5 h-5" />
            </button>

            {/* Image */}
            <img
              src={image}
              alt={`Prescription ${id}`}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
