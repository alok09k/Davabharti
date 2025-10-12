"use client";

import React from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { createPrescriptionOrder } from "@/features/order/orderThunks";
import { useRouter } from "next/navigation";

function PlaceOrderButton() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const selectedPrescriptionUrls = useAppSelector(
    (state) => state.prescription.quickOrderSelectedPrescription
  );
  const selectedAddress = useAppSelector(
    (state) => state.userProfile.selectedAddressForOrder
  );
  const { error, loading } = useAppSelector((state) => state.order);

  async function handlePlaceOrder() {
    if (!selectedAddress || !selectedPrescriptionUrls?.length) return;

    const result = await dispatch(
      createPrescriptionOrder({
        deliveryAddress: selectedAddress,
        followUpAction: "callMe",
        prescription: selectedPrescriptionUrls,
      })
    );

    if (createPrescriptionOrder.fulfilled.match(result)) {
      router.push("/user/orders");
    }
  }

  const isDisabled =
    !selectedPrescriptionUrls?.length || !selectedAddress || loading;

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handlePlaceOrder}
        disabled={isDisabled}
        className={`w-full md:w-[50%] flex items-center justify-center gap-2 px-4 py-2 rounded text-white transition ${
          isDisabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-primary hover:opacity-80"
        }`}
      >
        {loading && (
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            ></path>
          </svg>
        )}
        {loading ? "Placing Order..." : "Place Order"}
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export default PlaceOrderButton;
