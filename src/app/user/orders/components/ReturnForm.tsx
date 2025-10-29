// 'use client';

// import { useForm } from 'react-hook-form';
// import { useState } from 'react';
// import { IoCloudUploadOutline } from 'react-icons/io5';
// import { useAppDispatch } from '@/store/hooks';
// import { setShowReturnDrawer } from '@/features/user-profile/userProfileSlice';
// import { returnOrder } from '@/features/order/orderThunks';
// import UploadCard from '@/app/(order-now)/select-prescription/components/UploadCard';
// import type { ReturnOrderPayload } from '@/features/order/types';

// interface ReturnFormProps {
//   orderId: string; // ✅ get orderId as prop
// }

// export default function ReturnForm({ orderId }: ReturnFormProps) {
//   const dispatch = useAppDispatch();
//   const { register, handleSubmit, reset } = useForm<{ reasonOfReturn: string }>();
//   const [uploadedImages, setUploadedImages] = useState<string[]>([]); // ✅ track uploaded image URLs

//   const onUploadClick = () => {
//     console.log('Upload clicked');
//     // TODO: Implement actual upload (e.g., open file dialog / Cloudinary upload widget)
//   };

//   const onSubmit = (data: { reasonOfReturn: string }) => {
//     if (!uploadedImages.length) {
//       alert('Please upload at least one image as proof.');
//       return;
//     }

//     const payload: ReturnOrderPayload = {
//       orderId,
//       reasonOfReturn: data.reasonOfReturn,
//       images: uploadedImages,
//     };

//     dispatch(returnOrder(payload))
//       .unwrap()
//       .then(() => {
//         reset();
//         setUploadedImages([]);
//         dispatch(setShowReturnDrawer(false));
//       })
//       .catch((err) => {
//         console.error('❌ Return submission failed:', err);
//       });
//   };
//     return (
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//             {/* Upload Box */}
//             <div className="flex justify-start">
//                 <div
//                     onClick={onUploadClick}
//                     className="flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 cursor-pointer hover:border-primary hover:bg-primary/5 transition"
//                 >
//                     <IoCloudUploadOutline className="text-xl text-gray-600" />
//                     <span className="text-sm text-gray-700">Upload Return Proof</span>
//                 </div>
//             </div>
//             <UploadCard />

//             {/* Reason */}
//             <div>
//                 <label className="block text-sm font-medium mb-1">Reason *</label>
//                 <textarea
//                     {...register("reasonOfReturn", { required: true })}
//                     className="border border-gray-300 rounded-md w-full px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
//                     placeholder="Write return reason..."
//                     rows={3}
//                 />
//             </div>

//             {/* Submit Button */}
//             <button
//                 type="submit"
//                 className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-primary/90 transition cursor-pointer"
//             >
//                 Submit Return
//             </button>

//             {/* Cancel */}
//             <button
//                 type="button"
//                 onClick={() => dispatch(setShowReturnDrawer(false))}
//                 className="w-full bg-gray-200 py-2.5 rounded-md hover:bg-gray-300 transition cursor-pointer"
//             >
//                 Cancel
//             </button>
//         </form>
//     );
// }


'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setShowReturnDrawer } from '@/features/user-profile/userProfileSlice';
import { fetchOrderDetail, returnOrder } from '@/features/order/orderThunks';
import ReturnUploadCard from './ReturnUploadCard'; // ✅ new upload card
import type { ReturnOrderPayload } from '@/features/order/types';

interface ReturnFormProps {
  orderId: string;
}

export default function ReturnForm({ orderId }: ReturnFormProps) {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset } = useForm<{ reasonOfReturn: string }>();
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const onSubmit = (data: { reasonOfReturn: string, upiIdForCODRefund: string }) => {
    // if (!uploadedImages.length) {
    //   alert('Please upload at least one image as proof.');
    //   return;
    // }

    const { selectedOrder } = useAppSelector((s) => s.order);
    const order = selectedOrder.order ;
  


    const payload: ReturnOrderPayload = {
      orderId,
      reasonOfReturn: data.reasonOfReturn,
      images: uploadedImages,
      upiIdForCODRefund: data.upiIdForCODRefund,
    };

    dispatch(returnOrder(payload))
      .unwrap()
      .then(() => {
        reset();
        setUploadedImages([]);
        dispatch(setShowReturnDrawer(false));
        dispatch(fetchOrderDetail(orderId));
      })
      .catch((err) => {
        console.error('❌ Return submission failed:', err);
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Upload Proof */}
      <label className="block text-sm font-medium mb-1">Upload (optional)</label>
      <ReturnUploadCard onUploadComplete={setUploadedImages} />

      {/* Upi id */}
      { order.payment.paymentMethod == "COD" &&
        <div>
          <label className="block text-sm font-medium mb-1">UPI Id *</label>
          <input
            {...register('upiIdForCODRefund', { required: true })}
            className="border border-gray-300 rounded-md w-full px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            placeholder="Write Your upi id..."
          />
        </div>
      }

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium mb-1">Reason *</label>
        <textarea
          {...register('reasonOfReturn', { required: true })}
          className="border border-gray-300 rounded-md w-full px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          placeholder="Write return reason..."
          rows={3}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-primary/90 transition cursor-pointer"
      >
        Submit Return
      </button>

      {/* Cancel */}
      <button
        type="button"
        onClick={() => dispatch(setShowReturnDrawer(false))}
        className="w-full bg-gray-200 py-2.5 rounded-md hover:bg-gray-300 transition cursor-pointer"
      >
        Cancel
      </button>
    </form>
  );
}
