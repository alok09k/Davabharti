import { FiTrash2 } from "react-icons/fi";
import shelcal from "@/assets/shelcal.webp";
import Image from "next/image";
import { useAppDispatch } from "@/store/hooks";
import { deleteCartItem } from "@/features/cart/cartThunks";

interface CartCardProps {
  item: {
    id: string;
    quantity: number;
    priceAtTime: number;
    medicine: {
      id: string;
      productName: string;
      productCode: string;
      prescriptionRequired: boolean;
      packagingSize: string;
    };
  };
  subTotal: string | number; // ✅ NEW PROP
  onDelete: (id: string) => void;
}

export default function CartCard({ item, subTotal }: CartCardProps) {
  const prescriptionLabel = item.medicine.requiresPrescription
    ? "Item requires prescription"
    : "Item not required prescription";

  const dispatch = useAppDispatch();
  const deleteHandler = (id: string) => {
    dispatch(deleteCartItem(id));
  }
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
            alt={item?.medicine?.productName}
            className="w-full h-full p-2 object-cover rounded-md cursor-pointer"
          />
        </div>

        {/* Medicine Details */}
        <div className="flex-1 ml-4 sm:ml-6">
          {/* Name + Quantity */}
          <div className="flex justify-between items-start">
            <h3 className="text-gray-900 font-medium text-sm sm:text-base cursor-pointer">
              {item?.medicine?.productName}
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
          {/* <p className="text-gray-600 text-xs sm:text-sm mt-1">{item?.medicine?.desc}</p> */}
          <p className="text-gray-500 text-xs mt-1">{item.medicine.packagingSize}</p>
          <p className="mt-1 font-semibold text-gray-900">{item.priceAtTime}</p>

          {/* Delivery Info + Delete */}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs sm:text-sm text-gray-600">
              Delivery in 5 days
            </p>
            <button
              onClick={(e) => {
                e.preventDefault(); // stops the default form submit refresh
                deleteHandler(item.id);
              }}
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
