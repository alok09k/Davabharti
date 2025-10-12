import { useAppSelector } from '@/store/hooks';
import React from 'react'

function PlaceOrderButton() {
     const selectedPrescriptionUrls = useAppSelector((state) => state.prescription.quickOrderSelectedPrescription);
      const selectedAddress = useAppSelector((state) => state.userProfile.selectedAddressForOrder);
      
  return (
    <button className=" w-full md:w-[50%] text-center px-4 py-1 bg-primary text-white rounded hover:opacity-70">
        Place Order
    </button>
  )
}

export default PlaceOrderButton