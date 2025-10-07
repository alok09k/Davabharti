"use client";

import {BeakerIcon,} from "@heroicons/react/24/outline";
import { HiOutlineClipboardList } from "react-icons/hi";
import { TbTruckDelivery } from "react-icons/tb";

interface MedicineInfoCardProps {
  returnable?: string | boolean;
  prescriptionRequired?: string | boolean;
  typeOfMedicine?: string;
}

export default function MedicineInfoCard({
  returnable,
  prescriptionRequired,
  typeOfMedicine,
}: MedicineInfoCardProps) {
  const info = [
    {
      id: 1,
      name: "Returnable",
      value:
        typeof returnable === "boolean"
          ? returnable
            ? "Yes"
            : "No"
          : returnable || "N/A",
      icon: TbTruckDelivery,
    },
    {
      id: 2,
      name: "Prescription Required",
      value:
        typeof prescriptionRequired === "boolean"
          ? prescriptionRequired
            ? "Yes"
            : "No"
          : prescriptionRequired || "N/A",
      icon: HiOutlineClipboardList,
    },
    {
      id: 3,
      name: "Type of Medicine",
      value: typeOfMedicine || "N/A",
      icon: BeakerIcon,
    },
  ];

  return (
    <div className="bg-white py-4 md:py-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-wrap md:flex-nowrap justify-center md:justify-between items-center px-3 gap-3 md:gap-6">
        {info.map((item, index) => {
          const Icon = item.icon;
          const showDivider = index < info.length - 1; // no divider after last item
          return (
            <div
              key={item.id}
              className="relative flex items-center justify-center gap-2 md:gap-3 text-center flex-1 min-w-[100px] md:min-w-[180px]"
            >
              {/* Divider - visible only on desktop */}
              {showDivider && (
                <div className=" absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-gray-300"></div>
              )}

              <Icon
                className="h-8 w-8 md:h-10 md:w-10 text-primary flex-shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col text-left">
                <p className="text-xs md:text-sm font-semibold text-gray-900 leading-tight">
                  {item.name}
                </p>
                <p className="text-xs md:text-sm text-gray-600">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
