// "use client"
// import AddressCard from '@/app/user/addresses/components/AddressCard'
// import { Address } from '@/features/user-profile/types';
// import React, { useState } from 'react'
// import { IoAddCircleOutline } from 'react-icons/io5';

// const initialAddresses: Address[] = [
//   {
//     id: "1",
//     name: "Alok Kumar",
//     phone_number: "8709483371",
//     address_line_1: "Flat No. 203, Shanti Residency, Boring Road",
//     city_district: "Patna",
//     state: "Bihar",
//     pincode: "800001",
//     tag: "Home",
//     is_default:true
//   },
//   {
//     id: "2",
//     name: "Rohit Sharma",
//     phone_number: "9521348750",
//     address_line_1: "Block 4, Technopark Tower, Sector 62",
//     city_district: "Noida",
//     state: "Uttar Pradesh",
//     pincode: "201309",
//     tag: "Office",
//     is_default:false
//   },
// ];

// function SelectAddress() {
  
//   return (
//     <div className=' grid grid-cols-1 grid-cols-2  gap-6'>
//      {initialAddresses.map((addr) => (
//                 <AddressCard key={addr.id} data={addr} onDelete={()=>console.log("deleted")} onEdit={()=>console.log("edit")
    
//                 } />
//               ))}
//      <button className='min-w-[200] min-h-[100] flex flex-col items-center justify-center'>
//       <IoAddCircleOutline />
//       <span>Add New Address</span>
//      </button>
//     </div>
//   )
// }

// export default SelectAddress

// src/components/shared/select-address/SelectAddress.tsx
"use client";

import React, { useMemo, useState, useCallback } from "react";
import AddressCard from "@/app/user/addresses/components/AddressCard";
import { Address } from "@/features/user-profile/types";
import { IoAddCircleOutline } from "react-icons/io5";

/**
 * Props: later when integrating with Redux you can pass addresses and selectedId, or connect here.
 */
interface Props {
  addresses?: Address[]; // optional, default dummy used for UI/demo
  onSelect?: (addressId: string) => void; // callback when user selects an address
  onAddNew?: () => void;
  onEdit?: (address: Address) => void;
  onDelete?: (id: string) => void;
}

const demoAddresses: Address[] = [
 {
  id: "1",
  name: "Alok Kumar",
  phone_number: "8709483371",
  address_line_1: "Flat No. 203, Shanti Residency, Boring Road",
  city_district: "Patna",
  state: "Bihar",
  pincode: "800001",
  tag: "Home",
  is_default: true,
},
{
  id: "2",
  name: "Rohit Sharma",
  phone_number: "9521348750",
  address_line_1: "Block 4, Technopark Tower, Sector 62",
  city_district: "Noida",
  state: "Uttar Pradesh",
  pincode: "201309",
  tag: "Office",
  is_default: false,
},
{
  id: "3",
  name: "Sneha Rani",
  phone_number: "7896541230",
  address_line_1: "Plot No. 45, Nandini Enclave, Khandagiri",
  city_district: "Bhubaneswar",
  state: "Odisha",
  pincode: "751030",
  tag: "Home",
  is_default: false,
},
{
  id: "4",
  name: "Arjun Mehta",
  phone_number: "9873214560",
  address_line_1: "House No. 12B, Green Valley, Baner",
  city_district: "Pune",
  state: "Maharashtra",
  pincode: "411045",
  tag: "Work",
  is_default: false,
},
{
  id: "5",
  name: "Priya Singh",
  phone_number: "9812345678",
  address_line_1: "D-204, Palm Heights, Sector 77",
  city_district: "Gurugram",
  state: "Haryana",
  pincode: "122001",
  tag: "Home",
  is_default: false,
},
{
  id: "6",
  name: "Rakesh Das",
  phone_number: "7009123456",
  address_line_1: "Near Utkal University, Vani Vihar",
  city_district: "Bhubaneswar",
  state: "Odisha",
  pincode: "751004",
  tag: "Parents",
  is_default: false,
}
];

export default function SelectAddress({
  addresses = demoAddresses,
  onSelect,
  onAddNew,
  onEdit,
  onDelete,
}: Props) {
  // pick default from list; fallback to first
  const defaultSelected = useMemo(() => {
    const d = addresses.find((a) => a.is_default);
    return d?.id ?? addresses[0]?.id ?? null;
  }, [addresses]);

  const [selectedId, setSelectedId] = useState<string | null>(defaultSelected);

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      if (onSelect) onSelect(id);
      // If using Redux, dispatch selection here instead of or in addition to onSelect
      // e.g. dispatch(setSelectedAddress(id))
    },
    [onSelect]
  );

  return (
    <div className="w-full">
      <h2 className="text-lg md:text-xl font-semibold mb-4">Select Delivery Address</h2>

      <div
        role="radiogroup"
        aria-label="Saved delivery addresses"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8"
      >

          {/* Add new card button */}
        <button
          type="button"
          onClick={() => onAddNew?.()}
          className="flex min-h-[140px] bg-gray-50 items-center justify-center flex-col border-2 border-dashed border-gray-200 rounded-md p-4 text-sm text-gray-600 hover:border-primary hover:text-primary transition"
          aria-label="Add new address"
        >
          <IoAddCircleOutline className="w-7 h-7 mb-2" />
          <span className="font-medium">Add New Address</span>
        </button>


        {addresses.map((addr) => (
          <AddressCard
            key={addr.id}
            data={addr}
            selected={selectedId === addr.id}
            onSelect={() => handleSelect(addr.id)}
            onEdit={() => onEdit?.(addr)}
            onDelete={() => onDelete?.(addr.id)}
          />
        ))}

     
      </div>
    </div>
  );
}
