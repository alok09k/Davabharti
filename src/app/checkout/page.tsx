"use client";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useAppSelector } from "@/store/hooks";

export default function Checkout() {
  const [prescription, setPrescription] = useState("no");
  const { user } = useAppSelector((state) => state.userProfile); // assuming you already have userProfile in store
  const address = user?.addresses?.[0]; // default address for demo

  return (
    <div className="bg-gray-50 min-h-screen px-4 sm:px-6 lg:px-12 py-8">
      {/* Page Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 🧾 Left Side: Prescription + Address */}
        <div className="lg:col-span-2 space-y-8">
          {/* Prescription Section */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              Item in your cart required Prescription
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
                  <p className="text-sm text-gray-600">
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
                  <p className="font-medium text-gray-800">
                    I have prescription
                  </p>
                  <p className="text-sm text-gray-600">
                    Our pharmacist will dispense medicines only if the prescription is valid.
                  </p>
                </div>
              </label>
            </div>
          </section>

          {/* Address Section */}
          <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              Select Delivery Address
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Address Card */}
              {address && (
                <div className="border-2 border-green-300 bg-green-50 rounded-md p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <input
                        type="radio"
                        checked
                        className="text-primary"
                        readOnly
                      />
                      <h3 className="font-semibold text-gray-900">
                        {address.name} (Default)
                      </h3>
                    </div>

                    <p className="text-sm text-gray-800">
                      <span className="font-semibold">Mobile:</span>{" "}
                      {address.phone_number}
                    </p>
                    <p className="text-sm text-gray-800">
                      <span className="font-semibold">Email:</span>{" "}
                      {user?.email || "user@email.com"}
                    </p>
                    <p className="text-sm text-gray-800">
                      <span className="font-semibold">Address:</span>{" "}
                      {`${address.address_line_1}, ${address.address_line_2 || ""}, ${address.city_district}, ${address.state}-${address.pincode}`}
                    </p>
                  </div>

                  <div className="flex justify-between mt-3 text-sm font-semibold text-green-700">
                    <button className="hover:underline">REMOVE</button>
                    <button className="hover:underline">EDIT</button>
                  </div>
                </div>
              )}

              {/* Add New Address */}
              <div className="border-2 border-dashed border-gray-300 rounded-md p-4 flex flex-col justify-center items-center hover:bg-gray-50 cursor-pointer transition">
                <FaPlus className="text-gray-400 text-xl mb-2" />
                <p className="text-sm font-medium text-gray-700">
                  Add new address
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* 💰 Right Side: Coupons + Summary */}
        <div className="space-y-6">
          {/* Coupon Section */}
          <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Apply Coupons
            </h2>
            <button className="w-full bg-primary text-white font-medium py-2 rounded-md hover:bg-primary/90 transition">
              Apply Promocode
            </button>
          </section>

          {/* Shopping Summary */}
          <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Shopping Cart
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt>Total</dt>
                <dd>Rs 344.12</dd>
              </div>
              <div className="flex justify-between border-t pt-2">
                <dt>Delivery Charge</dt>
                <dd className="font-medium">Rs 80.00</dd>
              </div>
              <div className="flex justify-between border-t pt-2 text-base font-semibold">
                <dt>Total Amount</dt>
                <dd>Rs 424.12</dd>
              </div>
            </dl>

            <div className="mt-4 bg-orange-50 text-orange-700 text-sm rounded-md p-3 text-center">
              Add Rs 156.88 worth of eligible items to get FREE Delivery
            </div>

            <button className="mt-5 w-full bg-primary text-white font-semibold py-2.5 rounded-md hover:bg-primary/90 transition">
              Preview Order
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
