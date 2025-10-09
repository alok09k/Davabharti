import { FiTrash2 } from "react-icons/fi";
import shelcal from "@/assets/shelcal.webp";
import Image from "next/image";

interface Medicine {
  id: number;
  name: string;
  desc: string;
  packaging: string;
  price: string;
  deliveryDays: string;
  imageSrc: string;
  requiresPrescription?: boolean;
}

interface MedicineCardProps {
  medicine: Medicine;
  onDelete?: (id: number) => void;
}

export default function CartCard({ medicine, onDelete }: MedicineCardProps) {
  const prescriptionLabel = medicine.requiresPrescription
    ? "Item requires prescription"
    : "Item not required prescription";

  return (
    <div className="border border-gray-200 rounded-md bg-white shadow-sm my-4">
      {/* 💊 Prescription Info */}
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 rounded-t-md">
        <h3 className="text-gray-700 text-xs sm:text-sm font-medium">
          {prescriptionLabel}
        </h3>
      </div>

      {/* 🩺 Medicine Content */}
      <div className="flex items-start justify-between px-5 py-4 sm:py-5">
        {/* Medicine Image */}
        <div className="w-24 h-20 sm:w-35 sm:h-28 shrink-0">
          <Image
            src={shelcal}
            alt={medicine.name}
            className="w-full h-full p-2 object-cover rounded-md cursor-pointer"
          />
        </div>

        {/* Medicine Details */}
        <div className="flex-1 ml-4 sm:ml-6">
          {/* Name + Quantity */}
          <div className="flex justify-between items-start">
            <h3 className="text-gray-900 font-medium text-sm sm:text-base cursor-pointer">
              {medicine.name}
            </h3>
            <select
              className="rounded-md border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm px-2 py-1 outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              defaultValue="1"
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Description & Price */}
          <p className="text-gray-600 text-xs sm:text-sm mt-1">{medicine.desc}</p>
          <p className="text-gray-500 text-xs mt-1">{medicine.packaging}</p>
          <p className="mt-1 font-semibold text-gray-900">{medicine.price}</p>

          {/* Delivery Info + Delete */}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs sm:text-sm text-gray-600">
              Delivery in {medicine.deliveryDays}
            </p>
            <button
              onClick={() => onDelete?.(medicine.id)}
              className="flex items-center gap-1 text-primary text-xs sm:text-sm cursor-pointer hover:opacity-80"
            >
              <FiTrash2 className="w-4 h-4" /> Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
