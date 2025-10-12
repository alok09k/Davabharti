"use client";
import UploadPrescription from "@/components/shared/upload-prescription/UploadPrescription";
import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col lg:flex-row items-stretch justify-center gap-4 px-4 py-8 md:px-8 lg:px-16 bg-gray-50">
      {/* Upload section */}
      <section className="w-full lg:w-[40dvw] flex justify-center">

          {/* Upload component */}
          <UploadPrescription href="/checkout" orderType="order" />
        
      </section>

      {/* Guide section */}
      <article className="w-full md:w-[80%] lg:w-[40dvw] bg-white rounded-lg border border-gray-300 shadow-md overflow-hidden flex flex-col p-6 min-h-[75vh]">
        {/* Heading */}
        <header className="border-b border-gray-200 pb-3 mb-4">
          <h3 className="text-base md:text-lg font-semibold text-gray-800">
            Guide for a valid prescription
          </h3>
        </header>

        {/* Content */}
        <div className="flex flex-col md:flex-row gap-5 flex-1">
          {/* Image */}
          <div className="w-full md:w-1/2 h-[250px] md:h-auto rounded-lg overflow-hidden shadow-inner bg-gray-50">
            <img
              src="/validate_rx.svg"
              alt="Prescription upload preview"
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>

          {/* Bullet points */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <ul className="list-disc list-inside space-y-2 text-sm md:text-base leading-relaxed text-gray-700">
              <li>
                <strong>Validate Prescription Guide</strong>
              </li>
              <li>Don’t crop out any part of the image</li>
              <li>Avoid blurred image</li>
              <li>Include details of doctor, patient & clinic visit date</li>
              <li>Medicines will be dispensed as per prescription</li>
              <li>Supported file types: jpeg, jpg, png, pdf</li>
              <li>Maximum allowed file size: 5MB</li>
            </ul>
          </div>
        </div>

        <p className="mt-5 text-xs md:text-sm font-medium text-gray-600">
          *Government regulations require a valid prescription
        </p>
      </article>
    </div>
  );
};

export default Page;
