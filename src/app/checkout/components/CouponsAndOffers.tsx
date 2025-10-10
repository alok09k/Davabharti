"use client";
import React, { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import CouponCard from "./CouponCard";

interface Coupon {
  id: string;
  code: string;
  description: string;
}

export default function CouponsAndOffers({
  onClose,
}: {
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [coupons] = useState<Coupon[]>([
    {
      id: "1",
      code: "DAVA10",
      description: "Get extra 15% off on your First order (of medicines & health products)",
    },
    {
      id: "2",
      code: "DAVA10",
      description: "Get extra 8% off on your First order (of medicines & health products)",
    },
    {
      id: "1",
      code: "DAVA10",
      description: "Get extra 15% off on your First order (of medicines & health products)",
    },
    {
      id: "2",
      code: "DAVA10",
      description: "Get extra 8% off on your First order (of medicines & health products)",
    },
    {
      id: "1",
      code: "DAVA10",
      description: "Get extra 15% off on your First order (of medicines & health products)",
    },
    {
      id: "2",
      code: "DAVA10",
      description: "Get extra 8% off on your First order (of medicines & health products)",
    },
  ]);

  const handleApply = (code: string) => {
    alert(`Applied coupon: ${code}`);
  };

  // 🧠 Lock background scroll when modal opens
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0  z-50 flex items-center justify-center bg-black/40 px-2 sm:px-4">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md sm:max-w-lg md:max-w-xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Coupons & offers
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition cursor-pointer"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1">
          {/* Input Section */}
          <div className="flex items-center gap-2 p-4 border-b border-gray-200">
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
            <button
              disabled={!input}
              onClick={() => handleApply(input)}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                input
                  ? "bg-primary text-white hover:bg-primary/90"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              Apply
            </button>
          </div>

          {/* Coupon List */}
          <div className="p-4">
            <h3 className="text-base font-semibold text-gray-800 mb-4">
              Available coupons
            </h3>

            {coupons.map((c) => (
              <CouponCard
                key={c.id}
                code={c.code}
                description={c.description}
                onApply={() => handleApply(c.code)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
