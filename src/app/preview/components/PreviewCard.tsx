"use client";
import Image from "next/image";
import shelcal from '@/assets/shelcal.webp'

interface Medicine {
  id: number;
  name: string;
  description: string;
  packaging: string;
  price: number;
  quantity: number;
  imageSrc: string;
  imageAlt: string;
}

interface MedicineCardProps {
  medicine: Medicine;
}

export default function PreviewCard({ medicine }: MedicineCardProps) {
  const total = medicine.price * medicine.quantity;

  return (
    <div className="flex items-start justify-between border border-gray-200 rounded-md p-4 shadow-sm bg-white hover:shadow-md transition">
      {/* 🩺 Medicine Image */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0">
        <Image
          src={shelcal}
          alt={medicine.imageAlt}
          width={80}
          height={80}
          className="rounded-md object-cover"
        />
      </div>

      {/* 💊 Medicine Details */}
      <div className="flex-1 ml-4 sm:ml-6">
        <div className="flex justify-between items-start">
          <h3 className="text-gray-900 font-medium text-sm sm:text-base">
            {medicine.name}
          </h3>
          <span className="text-xs text-gray-600">
            Qty: <strong>{medicine.quantity}</strong>
          </span>
        </div>

        <p className="text-gray-600 text-xs mt-1">{medicine.description}</p>
        <p className="text-gray-500 text-xs mt-1">{medicine.packaging}</p>

        <div className="flex justify-between items-center mt-2">
          <p className="font-medium text-gray-900 text-sm">
            ₹{total}
          </p>
          <p className="font-semibold text-primary text-sm">
            ₹{total.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
