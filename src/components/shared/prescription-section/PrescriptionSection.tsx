"use client";

import { useState } from "react";
import Image from "next/image";
import { IoClose } from "react-icons/io5";
import { useAppSelector } from "@/store/hooks";

export default function PrescriptionSection() {
  const { saved } = useAppSelector((state) => state.prescription);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  if (!saved?.length)
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-6">
        <h3 className="text-gray-800 text-base sm:text-lg font-semibold mb-3">
          Prescription
        </h3>
        <p className="text-sm text-gray-600">
          No prescriptions uploaded yet.
        </p>
      </div>
    );

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-6">
        <h3 className="text-gray-800 text-base sm:text-lg font-semibold mb-3">
          Uploaded Prescriptions
        </h3>

        <div className="flex flex-wrap gap-4">
          {saved.map((p) => (
            <div
              key={p.id}
              className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-md overflow-hidden border border-gray-200 cursor-pointer hover:shadow-md transition-all duration-200"
              onClick={() => setPreviewUrl(p.url)} // 👈 open preview modal
            >
              <img
                src={p.url}
                alt={p.fileName}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Preview Modal */}
      {previewUrl && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setPreviewUrl(null)} // close on background click
        >
          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setPreviewUrl(null);
            }}
            className="absolute top-5 right-5 z-50 text-white text-3xl hover:text-gray-300 transition cursor-pointer"
          >
            <IoClose />
          </button>

          {/* Image Container */}
          <div
            className="relative flex items-center justify-center w-full h-full"
            onClick={(e) => e.stopPropagation()} // prevent close on image click
          >
            <div className="relative w-[90vw] h-[90vh] max-w-[1200px] max-h-[800px] flex items-center justify-center">
              <img
                src={previewUrl}
                alt="Prescription Full View"
                fill
                className="object-contain rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
