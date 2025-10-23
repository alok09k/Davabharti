// 'use client';

// import { FiTrash2 } from 'react-icons/fi';
// import shelcal from '@/assets/shelcal.webp';
// import Image from 'next/image';
// import { useAppDispatch } from '@/store/hooks';
// import {
//   deleteCartItem,
//   updateCart, // ✅ You’ll add this thunk below
// } from '@/features/cart/cartThunks';
// import { useState } from 'react';
// import medicine from '@/app/medicines/[id]/page';

// interface CartCardProps {
//   item: {
//     id: string;
//     quantity: number;
//     priceAtTime: number;
//     medicine: {
//       id: string;
//       productName: string;
//       productCode: string;
//       prescriptionRequired: boolean;
//       packagingSize: string;
//       images: string[];
//     };
//   };
// }

// export default function CartCard({ item }: CartCardProps) {
//   const dispatch = useAppDispatch();

//   // Local state for instant UI update
//   const [quantity, setQuantity] = useState(item.quantity);

//   // ✅ Label fix — your field name is `prescriptionRequired`, not `requiresPrescription`
//   const prescriptionLabel = item.medicine.prescriptionRequired
//     ? 'Item requires prescription'
//     : 'Prescription not required';

//   // ✅ Quantity change handler
//   const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const newQty = parseInt(e.target.value);
//     e.preventDefault();
//     dispatch(
//       updateCart({
//         id: item.id,
//         payload: { quantity: newQty },
//       })
//     )
//       .unwrap()
//       .then(() => {
//         // ✅ Action fulfilled
//         window.location.reload();
//       });
//   };

//   // ✅ Delete handler
//   const handleDelete = (e: React.MouseEvent) => {
//     dispatch(deleteCartItem(item.id))
//       .unwrap()
//       .then(() => {
//         window.location.reload();
//       });
//   };

//   const imageSrc =
//     item.medicine.images && item.medicine.images.length > 0
//       ? item.medicine.images[0]
//       : 'placeholder';

//   return (
//     <div className="border border-gray-200 rounded-md bg-white shadow-sm my-4">
//       {/* 💊 Prescription Info */}
//       <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 rounded-t-md">
//         <h3 className="text-gray-700 text-xs sm:text-sm font-medium">{prescriptionLabel}</h3>
//       </div>

//       {/* 🩺 Medicine Content */}
//       <div className="flex items-start justify-between px-5 py-4 sm:py-5">
//         {/* Medicine Image */}
//         <div className="w-24 h-20 sm:w-35 sm:h-28 shrink-0">
//           <img
//             src={imageSrc}
//             alt={item?.medicine?.productName}
//             className="w-full h-full p-2 object-contain rounded-md cursor-pointer"
//           />
//         </div>

//         {/* Medicine Details */}
//         <div className="flex-1 ml-4 sm:ml-6">
//           {/* Name + Quantity */}
//           <div className="flex justify-between items-start">
//             <h3 className="text-gray-900 font-medium text-sm sm:text-base cursor-pointer">
//               {item?.medicine?.productName}
//             </h3>

//             {/* ✅ Show backend quantity + handle update */}
//             <select
//               value={quantity}
//               onChange={handleQuantityChange}
//               className="rounded-md border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm px-2 py-1 outline-none focus:ring-1 focus:ring-primary cursor-pointer"
//             >
//               {[...Array(10)].map((_, i) => (
//                 <option key={i + 1} value={i + 1}>
//                   {i + 1}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <p className="text-gray-500 text-xs mt-1">{item.medicine.packagingSize}</p>

//           <p className="mt-1 font-semibold text-gray-900">₹{item.priceAtTime.toFixed(2)}</p>

//           {/* Delivery Info + Delete */}
//           <div className="mt-3 flex items-center justify-between">
//             <p className="text-xs sm:text-sm text-gray-600">Delivery in 5 days</p>

//             <button
//               onClick={handleDelete}
//               className="flex items-center gap-1 text-primary text-xs sm:text-sm cursor-pointer hover:opacity-80"
//             >
//               <FiTrash2 className="w-4 h-4" /> Delete
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import { FiTrash2 } from 'react-icons/fi';
import { useAppDispatch } from '@/store/hooks';
import {
  deleteCartItem,
  updateCart,
} from '@/features/cart/cartThunks';
import { useState } from 'react';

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
      images: string[];
    };
  };
  onCartUpdate?: () => void; // ✅ Add this prop for refresh callback
}

export default function CartCard({ item, onCartUpdate }: CartCardProps) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(item.quantity);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const prescriptionLabel = item.medicine.prescriptionRequired
    ? 'Item requires prescription'
    : 'Prescription not required';

  // ✅ Improved quantity change handler
  const handleQuantityChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newQty = parseInt(e.target.value);
    
    if (newQty === quantity) return; // No change needed
    
    setQuantity(newQty);
    setUpdating(true);

    try {
      await dispatch(
        updateCart({
          id: item.id,
          payload: { quantity: newQty },
        })
      ).unwrap();
      
      // ✅ Success - trigger parent refresh instead of reload
      onCartUpdate?.();
    } catch (error) {
      console.error('Failed to update quantity:', error);
      // ✅ Revert local state on error
      setQuantity(item.quantity);
    } finally {
      setUpdating(false);
    }
  };

  // ✅ Improved delete handler
  const handleDelete = async (e: React.MouseEvent) => {
    setDeleting(true);

    try {
      await dispatch(deleteCartItem(item.id)).unwrap();
      // ✅ Success - trigger parent refresh instead of reload
      onCartUpdate?.();
    } catch (error) {
      console.error('Failed to delete item:', error);
    } finally {
      setDeleting(false);
    }
  };

  const imageSrc =
    item.medicine.images && item.medicine.images.length > 0
      ? item.medicine.images[0]
      : '/placeholder-image.png'; // Use a proper placeholder

  return (
    <div className="border border-gray-200 rounded-md bg-white shadow-sm my-4">
      {/* 💊 Prescription Info */}
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 rounded-t-md">
        <h3 className="text-gray-700 text-xs sm:text-sm font-medium">{prescriptionLabel}</h3>
      </div>

      {/* 🩺 Medicine Content */}
      <div className="flex items-start justify-between px-5 py-4 sm:py-5">
        {/* Medicine Image */}
        <div className="w-24 h-20 sm:w-35 sm:h-28 shrink-0">
          <img
            src={imageSrc}
            alt={item?.medicine?.productName}
            className="w-full h-full p-2 object-contain rounded-md cursor-pointer"
          />
        </div>

        {/* Medicine Details */}
        <div className="flex-1 ml-4 sm:ml-6">
          {/* Name + Quantity */}
          <div className="flex justify-between items-start">
            <h3 className="text-gray-900 font-medium text-sm sm:text-base cursor-pointer">
              {item?.medicine?.productName}
            </h3>

            {/* ✅ Quantity selector with loading state */}
            <div className="relative">
              <select
                value={quantity}
                onChange={handleQuantityChange}
                disabled={updating}
                className={`rounded-md border border-gray-300 bg-white text-gray-700 text-xs sm:text-sm px-2 py-1 outline-none focus:ring-1 focus:ring-primary cursor-pointer ${
                  updating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
              {updating && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
              )}
            </div>
          </div>

          <p className="text-gray-500 text-xs mt-1">{item.medicine.packagingSize}</p>

          <p className="mt-1 font-semibold text-gray-900">₹{item.priceAtTime.toFixed(2)}</p>

          {/* Delivery Info + Delete */}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs sm:text-sm text-gray-600">Delivery in 5 days</p>

            <button
              onClick={handleDelete}
              disabled={deleting}
              className={`flex items-center gap-1 text-primary text-xs sm:text-sm ${
                deleting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-80'
              }`}
            >
              <FiTrash2 className="w-4 h-4" /> 
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}