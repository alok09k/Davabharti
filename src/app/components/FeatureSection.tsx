// src/components/shared/FeatureSection.tsx
import React from "react";
import { TbTruckDelivery, TbShoppingCart } from "react-icons/tb";
import { ImCreditCard } from "react-icons/im";
import { BiSupport } from "react-icons/bi";
import { LuClipboardPenLine } from "react-icons/lu";

export default function FeatureSection() {
  return (
    <section aria-labelledby="features-heading" className="mt-6">
      <h2 id="features-heading" className="sr-only">Site features and benefits</h2>

      <div className="hidden md:grid grid-cols-5 gap-6 px-4 sm:px-6 md:px-20 py-6 sm:py-8 max-w-8xl mx-auto">
        <article className="flex items-center gap-4" aria-hidden="false">
          <div className="rounded-full bg-orange-200 p-3" aria-hidden>
            <TbTruckDelivery className="text-3xl text-gray-700" />
          </div>
          <div>
            <h3 className="font-semibold text-base">Free Delivery</h3>
            <p className="text-sm text-gray-500">For all orders over ₹120</p>
          </div>
        </article>

        <article className="flex items-center gap-4">
          <div className="rounded-full bg-blue-200 p-3"><ImCreditCard className="text-2xl text-gray-700" /></div>
          <div>
            <h3 className="font-semibold text-base">Safe Payment</h3>
            <p className="text-sm text-gray-500">100% secure payment</p>
          </div>
        </article>

        <article className="flex items-center gap-4">
          <div className="rounded-full bg-purple-200 p-3"><TbShoppingCart className="text-2xl text-gray-700" /></div>
          <div>
            <h3 className="font-semibold text-base">Shop With Confidence</h3>
            <p className="text-sm text-gray-500">If goods have problems</p>
          </div>
        </article>

        <article className="flex items-center gap-4">
          <div className="rounded-full bg-red-200 p-3"><BiSupport className="text-3xl text-gray-700" /></div>
          <div>
            <h3 className="font-semibold text-base">24/7 Help Center</h3>
            <p className="text-sm text-gray-500">Dedicated 24/7 support</p>
          </div>
        </article>

        <article className="flex items-center gap-4">
          <div className="rounded-full bg-green-200 p-3"><LuClipboardPenLine className="text-2xl text-gray-700" /></div>
          <div>
            <h3 className="font-semibold text-base">Friendly Services</h3>
            <p className="text-sm text-gray-500">30 day satisfaction guarantee</p>
          </div>
        </article>
      </div>

      {/* Promo banner */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-20 mt-6">
        <div className="bg-[#a4c2ee] rounded-xl shadow-lg px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-5 text-center">
          <h3 className="text-white font-semibold text-xl sm:text-2xl md:text-3xl mb-3">
            Dava Bharti – India's Most Trusted Online Pharmacy for Quality Medicine Delivery
          </h3>
          <p className="text-white text-sm sm:text-base md:text-lg opacity-90">
            Experience Trusted and Reliable Medicine Delivery with India's Leading Online Pharmacy – Order Now from Dava Bharti.
          </p>
        </div>
      </div>
    </section>
  );
}
