"use client";
import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import SelectAddress from "@/components/shared/select-address/SelectAddress";
import { HiChevronRight } from "react-icons/hi";
import { FaPercentage } from "react-icons/fa";
import CouponsAndOffers from "./components/CouponsAndOffers"; // ✅ import modal

export default function Checkout() {
  const [prescription, setPrescription] = useState("no");
  const [showCoupon, setShowCoupon] = useState(false); // ✅ fixed typo
  const { user } = useAppSelector((state) => state.userProfile);
  const address = user?.addresses?.[0];

  return (
    <>
      <div className="bg-gray-50 min-h-screen px-3 sm:px-5 md:px-8 lg:px-12 py-6 sm:py-8">
        {/* ✅ Page Title */}
        <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-10">
          Checkout
        </h1>

        {/* ✅ Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
          {/* 🧾 Left Section (Prescription + Address) */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* Prescription Section */}
            <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
                Item in your cart requires Prescription
              </h2>

              <div className="space-y-4">
                <label className="flex items-start gap-3 cursor-pointer border border-gray-200 rounded-md p-3 hover:border-primary transition">
                  <input
                    type="radio"
                    name="prescription"
                    checked={prescription === "no"}
                    onChange={() => setPrescription("no")}
                    className="mt-1 text-primary focus:ring-primary"
                  />
                  <div>
                    <p className="font-medium text-gray-800">
                      I don’t have a prescription
                    </p>
                    <p className="text-sm text-gray-600 leading-snug">
                      Dava Bharti doctors will consult you without charges for your order.
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer border border-gray-200 rounded-md p-3 hover:border-primary transition">
                  <input
                    type="radio"
                    name="prescription"
                    checked={prescription === "yes"}
                    onChange={() => setPrescription("yes")}
                    className="mt-1 text-primary focus:ring-primary"
                  />
                  <div>
                    <p className="font-medium text-gray-800">I have a prescription</p>
                    <p className="text-sm text-gray-600 leading-snug">
                      Our pharmacist will dispense medicines only if the prescription is valid.
                    </p>
                  </div>
                </label>
              </div>
            </section>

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
              <h2 className="text-lg font-semibold text-gray-800 mb-3">
                Shopping Cart
              </h2>

              <dl className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between">
                  <dt>Total</dt>
                  <dd>Rs 344.12</dd>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-2">
                  <dt>Delivery Charge</dt>
                  <dd className="font-medium">Rs 80.00</dd>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
                  <dt>Total Amount</dt>
                  <dd>Rs 424.12</dd>
                </div>
              </dl>

              <div className="mt-4 bg-orange-50 text-orange-700 text-xs sm:text-sm rounded-md p-3 text-center leading-snug">
                Add Rs 156.88 worth of eligible items to get FREE Delivery
              </div>

              <button className="mt-5 w-full bg-primary text-white font-semibold py-2.5 sm:py-3 rounded-md hover:bg-primary/90 transition cursor-pointer">
                Preview Order
              </button>
            </section>
          </div>
        </div>
      </div>

      {/* ✅ Coupon Modal */}
      {showCoupon && <CouponsAndOffers onClose={() => setShowCoupon(false)} />}
    </>
  );
}
