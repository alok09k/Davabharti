"use client";

import { useState } from "react";
import CartCard from "./components/CartCard";

export default function Cart() {
  const [medicines, setMedicines] = useState([
    {
      id: 1,
      name: "Paracetamol 650mg Tablet",
      desc: "Used to relieve fever and mild to moderate pain.",
      packaging: "Strip of 10 tablets",
      price: "₹35.00",
      deliveryDays: "2–3 days",
      imageSrc:
        "https://www.1mg.com/images/product/Paracetamol.jpg",
      requiresPrescription: false,
    },
    {
      id: 2,
      name: "Azithromycin 500mg Tablet",
      desc: "Antibiotic used for bacterial infections.",
      packaging: "Strip of 5 tablets",
      price: "₹95.00",
      deliveryDays: "3–4 days",
      imageSrc:
        "https://www.1mg.com/images/product/Azithromycin.jpg",
        requiresPrescription: false,
    },
    {
      id: 3,
      name: "Vitamin C Chewable Tablet",
      desc: "Boosts immunity and reduces fatigue.",
      packaging: "Bottle of 60 tablets",
      price: "₹299.00",
      deliveryDays: "1–2 days",
      imageSrc:
        "https://www.1mg.com/images/product/VitaminC.jpg",
        requiresPrescription: true,
    },
  ]);

  const handleDelete = (id: number) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="bg-white">
      <main className="mx-auto max-w-2xl px-4 pt-16 pb-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Cart
        </h1>

        <form className="mt-5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
          {/* 🧾 Medicine List */}
          <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>

            <div >
              {medicines.map((medicine) => (
                <CartCard
                  key={medicine.id}
                  medicine={medicine}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>

          {/* 💰 Order Summary (as it is) */}
          <section
            aria-labelledby="summary-heading"
            className="mt-16 rounded-lg border-gray-200  bg-white shadow-sm px-4 py-4 sm:p-6 lg:col-span-5 lg:mt-4 lg:p-8"
          >
            <h2 id="summary-heading" className="text-lg font-medium text-gray-900">
              Order summary
            </h2>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Subtotal</dt>
                <dd className="text-sm font-medium text-gray-900">₹429.00</dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-sm text-gray-600">Shipping</dt>
                <dd className="text-sm font-medium text-gray-900">₹40.00</dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-medium text-gray-900">Total</dt>
                <dd className="text-base font-medium text-gray-900">₹469.00</dd>
              </div>
            </dl>
            <div className="mt-6">
              <button
                type="submit"
                className="w-full rounded-md bg-primary px-4 py-3 text-base font-medium text-white shadow-sm cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
}
