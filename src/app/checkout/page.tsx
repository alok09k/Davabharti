// 'use client';
// import { useEffect, useState } from 'react';
// import { useAppSelector } from '@/store/hooks';
// import SelectAddress from '@/components/shared/select-address/SelectAddress';
// import { HiChevronRight } from 'react-icons/hi';
// import { FaPercentage } from 'react-icons/fa';
// import CouponsAndOffers from './components/CouponsAndOffers'; // ✅ import modal
// import Link from 'next/link';
// import { useAppDispatch } from '@/store/hooks';
// import { fetchCart } from '@/features/cart/cartThunks';
// import RequiresPrescription from './components/RequiresPrescription';
// import SelectPatient from '@/components/shared/select-pacient/SelectPacient';
// import PrescriptionSection from '@/components/shared/prescription-section/PrescriptionSection';
// import Loader from '@/components/ui/loader';
// import { GoArrowLeft } from 'react-icons/go';
// import PatientDrawer from '@/components/shared/patient-drawer/PatientDrawer';
// import {setSelectedAddressForOrder,setShowPatientForm} from '@/features/user-profile/userProfileSlice';
// import {
//   createFamilyMember,
//   deleteFamilyMember,
//   updateFamilyMember,
// } from '@/features/user-profile/userProfileThunks';
// import { useRouter } from 'next/navigation';
// import { setEditingPatient, setIsEditing} from "@/features/user-profile/userProfileSlice";

// export default function Checkout() {
//   const [showCoupon, setShowCoupon] = useState(false); // ✅ fixed typo
//   const { user,selectedAddressForOrder } = useAppSelector((state) => state.userProfile);
//   const address = user?.addresses?.[0];
//   const dispatch = useAppDispatch();

//   const router = useRouter()
//   useEffect(() => {
//     dispatch(fetchCart());
//   }, []);

//   const { carts, loading } = useAppSelector((state) => state.cart);
//   const currentCart = carts[0];

//   const saved = useAppSelector((state) => state.prescription.orderSelectedPrescription);
//   const editingPatient = useAppSelector((state) => state.userProfile.editingPatient);
//   const isEditing = useAppSelector((state) => state.userProfile.isEditing);


//   const handleFormSubmit = async (data: any) => {
//     try {
//       if (isEditing && editingPatient) {
//         await dispatch(updateFamilyMember({ id: editingPatient.id, payload: data })).unwrap();
//       } else {
//         await dispatch(createFamilyMember(data)).unwrap();
//       }
//       dispatch(setShowPatientForm(false));
//       dispatch(setEditingPatient(null));
//       dispatch(setIsEditing(false));
//     } catch (error) { }
//   };

//   function handlePreview() {
//     if (!selectedAddressForOrder) return
//     router.push("/preview")
//   }

//   if (loading)
//     return (
//       <div className="flex items-center justify-center w-full h-[60vh]">
//         <Loader />
//       </div>
//     );

//   return (
//     <>
//       <div className="bg-gray-50 min-h-screen px-3 sm:px-5 md:px-8 lg:px-12 py-6 sm:py-8">
//         {/* ✅ Page Title */}
//         <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 ">Checkout</h1>

//         <div className="flex items-center mb-5">
//           <Link href="/cart">
//             <button
//               type="button"
//               className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
//             >
//               <GoArrowLeft className="text-lg" />
//               <span className="font-medium">Back</span>
//             </button>
//           </Link>
//         </div>

//         {/* ✅ Grid Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
//           {/* 🧾 Left Section (Prescription + Address) */}
//           <div className="lg:col-span-2 space-y-6 sm:space-y-8">
//             {/* Prescription Section */}
//             {currentCart?.items?.some((item) => item?.medicine?.prescriptionRequired) &&
//               (saved.length > 0 ? <PrescriptionSection /> : <RequiresPrescription />)}

//             <div>
//               <SelectPatient
//                 onEditPatient={(patient) => {
//                   dispatch(setEditingPatient(patient));
//                   dispatch(setIsEditing(true));
//                   dispatch(setShowPatientForm(true));
//                 }}
//               />
//             </div>
//             {/* Address Section */}
//             <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
//               <SelectAddress />
//             </section>
//           </div>

//           {/* 💰 Right Section (Coupons + Summary) */}
//           <div className="space-y-6 sm:space-y-8">
//             {/* Coupon Section */}
//             <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 sm:p-3 md:p-3">
//               <button
//                 type="button"
//                 onClick={() => setShowCoupon(true)} // ✅ open modal
//                 className="flex items-center justify-between w-full text-left cursor-pointer p-2 rounded-md transition hover:bg-gray-50"
//               >
//                 <div className="flex items-center gap-3">
//                   <FaPercentage className="text-gray-600 text-lg sm:text-xl" />
//                   <span className="text-sm sm:text-base font-medium text-gray-800">
//                     Apply coupon
//                   </span>
//                 </div>
//                 <HiChevronRight className="text-gray-500 text-lg sm:text-xl" />
//               </button>
//             </section>

//             {/* Shopping Summary */}
//             <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
//               <h2 className="text-lg font-semibold text-gray-800 mb-3">Shopping Cart</h2>

//               <dl className="space-y-3 text-sm sm:text-base">
//                 <div className="flex justify-between">
//                   <dt>Total</dt>
//                   <dd>₹{Number(currentCart?.sub_total).toFixed(2)}</dd>
//                 </div>

//                 <div className="flex justify-between border-t border-gray-200 pt-2">
//                   <dt>Delivery Charge</dt>
//                   <dd className="font-medium">₹ 0.00</dd>
//                 </div>

//                 <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
//                   <dt>Total Amount</dt>
//                   <dd>₹{Number(currentCart?.sub_total).toFixed(2)}</dd>
//                 </div>
//               </dl>

//               <div className="mt-4 bg-orange-50 text-orange-700 text-xs sm:text-sm rounded-md p-3 text-center leading-snug">
//                 Add Rs 156.88 worth of eligible items to get FREE Delivery
//               </div>


//               <button onClick={handlePreview} disabled={!selectedAddressForOrder} className="mt-5 w-full bg-primary text-white font-semibold py-2.5 sm:py-3 rounded-md hover:bg-primary/90 transition cursor-pointer">
//                 Preview Order
//               </button>

//             </section>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Coupon Modal */}
//       {showCoupon && <CouponsAndOffers onClose={() => setShowCoupon(false)} />}

//       <PatientDrawer
//         onSubmit={handleFormSubmit}
//         initialData={editingPatient}
//         isEditing={isEditing}
//       />
//     </>
//   );
// }



'use client';
import { useEffect, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import SelectAddress from '@/components/shared/select-address/SelectAddress';
import { HiChevronRight } from 'react-icons/hi';
import { FaPercentage } from 'react-icons/fa';
import CouponsAndOffers from './components/CouponsAndOffers'; // ✅ import modal
import Link from 'next/link';
import { useAppDispatch } from '@/store/hooks';
import { fetchCart } from '@/features/cart/cartThunks';
import RequiresPrescription from './components/RequiresPrescription';
import SelectPatient from '@/components/shared/select-pacient/SelectPacient';
import PrescriptionSection from '@/components/shared/prescription-section/PrescriptionSection';
import Loader from '@/components/ui/loader';
import { GoArrowLeft } from 'react-icons/go';
import PatientDrawer from '@/components/shared/patient-drawer/PatientDrawer';
import { setSelectedAddressForOrder, setShowPatientForm } from '@/features/user-profile/userProfileSlice';
import {
  createFamilyMember,
  deleteFamilyMember,
  updateFamilyMember,
} from '@/features/user-profile/userProfileThunks';
import { useRouter } from 'next/navigation';
import { setEditingPatient, setIsEditing } from "@/features/user-profile/userProfileSlice";

// Import shadcn alert dialog components
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getToken } from '@/features/auth/utils/tokenManager';
import { selectIsAuthenticated } from '@/features/auth/authSelectors';

export default function Checkout() {
  const [showCoupon, setShowCoupon] = useState(false); // ✅ fixed typo
  const [showAddressAlert, setShowAddressAlert] = useState(false); // ✅ state for address alert

  const [authChecked, setAuthChecked] = useState(false);
  const { user,selectedAddressForOrder } = useAppSelector((state) => state.userProfile);

  const address = user?.addresses?.[0];
  const dispatch = useAppDispatch();

  const router = useRouter()

  useEffect(() => {
    dispatch(fetchCart());
  }, []);
  // Check authentication status
  useEffect(() => {
    const token = getToken();
    if (!token || !selectIsAuthenticated) {
      // Redirect to cart if not authenticated
      router.push('/cart');
      return;
    }
    setAuthChecked(true);
  }, [selectIsAuthenticated, router]);




  const { carts, loading } = useAppSelector((state) => state.cart);
  const currentCart = carts[0];
  useEffect(() => {
    if (!carts.length) {
      dispatch(fetchCart());
    }
  }, [carts.length, dispatch]);

  const saved = useAppSelector((state) => state.prescription.orderSelectedPrescription);
  const editingPatient = useAppSelector((state) => state.userProfile.editingPatient);
  const isEditing = useAppSelector((state) => state.userProfile.isEditing);


  const handleFormSubmit = async (data: any) => {
    try {
      if (isEditing && editingPatient) {
        await dispatch(updateFamilyMember({ id: editingPatient.id, payload: data })).unwrap();
      } else {
        await dispatch(createFamilyMember(data)).unwrap();
      }
      dispatch(setShowPatientForm(false));
      dispatch(setEditingPatient(null));
      dispatch(setIsEditing(false));
    } catch (error) { }
  };

  function handlePreview() {
    if (!selectedAddressForOrder) {
      setShowAddressAlert(true);
      return;
    }

    router.push("/preview");
  }

    useEffect(() => {
    if (authChecked) {
      dispatch(fetchCart());
    }
  }, [authChecked]);



  // Show loading while checking auth or loading cart
  if (!authChecked || loading) {
    return (
      <div className="flex items-center justify-center w-full h-[60vh]">
        <Loader />
      </div>
    );
  }



  return (
    <>
      <div className="bg-gray-50 min-h-screen px-3 sm:px-5 md:px-8 lg:px-12 py-6 sm:py-8">
        {/* ✅ Page Title */}
        <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 ">Checkout</h1>

        <div className="flex items-center mb-5">
          <Link href="/cart">
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
            >
              <GoArrowLeft className="text-lg" />
              <span className="font-medium">Back</span>
            </button>
          </Link>
        </div>

        {/* ✅ Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
          {/* 🧾 Left Section (Prescription + Address) */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* Prescription Section */}
            {currentCart?.items?.some((item) => item?.medicine?.prescriptionRequired) &&
              (saved.length > 0 ? <PrescriptionSection /> : <RequiresPrescription />)}

            <div>
              <SelectPatient
                onEditPatient={(patient) => {
                  dispatch(setEditingPatient(patient));
                  dispatch(setIsEditing(true));
                  dispatch(setShowPatientForm(true));
                }}
              />
            </div>
            {/* Address Section */}
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
              <SelectAddress />
            </section>
          </div>

          {/* 💰 Right Section (Coupons + Summary) */}
          <div className="space-y-6 sm:space-y-8">
            {/* Coupon Section */}
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 sm:p-3 md:p-3">
              <button
                type="button"
                onClick={() => setShowCoupon(true)} // ✅ open modal
                className="flex items-center justify-between w-full text-left cursor-pointer p-2 rounded-md transition hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <FaPercentage className="text-gray-600 text-lg sm:text-xl" />
                  <span className="text-sm sm:text-base font-medium text-gray-800">
                    Apply coupon
                  </span>
                </div>
                <HiChevronRight className="text-gray-500 text-lg sm:text-xl" />
              </button>
            </section>

            {/* Shopping Summary */}
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Shopping Cart</h2>

              <dl className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between">
                  <dt>Total</dt>
                  <dd>₹{Number(currentCart?.sub_total).toFixed(2)}</dd>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-2">
                  <dt>Delivery Charge</dt>
                  <dd className="font-medium">₹ 0.00</dd>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
                  <dt>Total Amount</dt>
                  <dd>₹{Number(currentCart?.sub_total).toFixed(2)}</dd>
                </div>
              </dl>

              <div className="mt-4 bg-orange-50 text-orange-700 text-xs sm:text-sm rounded-md p-3 text-center leading-snug">
                Add Rs 156.88 worth of eligible items to get FREE Delivery
              </div>

              <button
                onClick={handlePreview}
                className="mt-5 w-full bg-primary text-white font-semibold py-2.5 sm:py-3 rounded-md hover:bg-primary/90 transition cursor-pointer"
              >
                Preview Order
              </button>
            </section>
          </div>
        </div>
      </div>

      {/* ✅ Coupon Modal */}
      {showCoupon && <CouponsAndOffers onClose={() => setShowCoupon(false)} />}

      {/* ✅ Address Alert Dialog */}
      <AlertDialog open={showAddressAlert} onOpenChange={setShowAddressAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Address Required</AlertDialogTitle>
            <AlertDialogDescription>
              Please add a delivery address to preview your order.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowAddressAlert(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <PatientDrawer
        onSubmit={handleFormSubmit}
        initialData={editingPatient}
        isEditing={isEditing}
      />
    </>
  );
}
