"use client";
import React from "react";
import { usePathname } from "next/navigation";

function TopNavbar() {
  const pathname = usePathname();

  // Show only on the homepage "/"
  if (pathname !== "/") return null;

  return (
    <div className="w-full bg-primary text-white">
      <div className="max-w-8xl mx-auto items-center justify-center px-3 sm:px-6 py-2 gap-2 sm:gap-0">
        <h3 className="text-center text-xs md:text-lg">
          Exclusive Online Offer: Get Upto 10% Off + Extra 15% Savings on Medicines & Healthcare Products
        </h3>
      </div>
    </div>
  );
}

export default TopNavbar;
