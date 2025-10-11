// "use client";
// import { useEffect, useState } from "react";
// import { HiPlus } from "react-icons/hi";
// import { IoClose } from "react-icons/io5";
// import AddressCard, { Address } from "./components/AddressCard";
// import AddressForm, { AddressFormValues } from "./components/AddressForm";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { fetchUserProfile } from "@/features/user-profile/userProfileThunks";

// const initialAddresses: Address[] = [
//   {
//     id: 1,
//     name: "Alok Kumar",
//     phone: "8709483371",
//     address: "Flat No. 203, Shanti Residency, Boring Road",
//     city: "Patna",
//     state: "Bihar",
//     pincode: "800001",
//     tag: "Home",
//   },
//   {
//     id: 2,
//     name: "Rohit Sharma",
//     phone: "9521348750",
//     address: "Block 4, Technopark Tower, Sector 62",
//     city: "Noida",
//     state: "Uttar Pradesh",
//     pincode: "201309",
//     tag: "Office",
//   },
// ];

// export default function Addresses() {
//   const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
//   const [showDrawer, setShowDrawer] = useState(false);

//   const handleAddAddress = (data: AddressFormValues) => {
//     const newAddress: Address = { id: Date.now(), ...data };
//     setAddresses((prev) => [...prev, newAddress]);
//     setShowDrawer(false);
//   };

//   const dispatch = useAppDispatch();
//   useEffect(() => {
//     dispatch(fetchUserProfile());
//   }, [])

//   const { user } = useAppSelector((state) => state.userProfile);
//   console.log(user?.addresses);

//   return (
//     <div className="bg-gray-50 p-4 sm:p-6">
//       <div className="max-w-5xl mx-auto space-y-4">
//         {/* Header */}
//         <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
//           Manage Addresses
//         </h2>

//         {/* Add New Button */}
//         <button
//           onClick={() => setShowDrawer(true)}
//           className="flex items-center gap-2 text-blue-600 font-medium text-sm border border-gray-200 rounded-md px-4 py-3 bg-white hover:bg-blue-50 transition cursor-pointer"
//         >
//           <HiPlus className="w-5 h-5" />
//           ADD A NEW ADDRESS
//         </button>

//         {/* Address List */}
//         <div className="space-y-3">
//           {user?.addresses.map((addr) => (
//             <AddressCard key={addr.id} data={addr} />
//           ))}
//         </div>
//       </div>

//       {/* Slide Drawer */}
//       <div
//         className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${showDrawer ? "translate-x-0" : "translate-x-full"
//           }`}
//       >
//         {/* Transparent Overlay (click to close) */}
//         <div
//           className={`flex-1 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${showDrawer ? "opacity-100" : "opacity-0 pointer-events-none"
//             }`}
//           onClick={() => setShowDrawer(false)}
//         ></div>

//         {/* Drawer Panel */}
//         <div className="w-full sm:w-[400px] md:w-[480px] bg-white h-full shadow-2xl flex flex-col">
//           {/* Header */}
//           <div className="flex items-center justify-between border-b px-5 py-4">
//             <h3 className="text-lg font-semibold text-gray-800">Add New Address</h3>
//             <button
//               onClick={() => setShowDrawer(false)}
//               className="p-2 rounded-full hover:bg-gray-100 transition"
//             >
//               <IoClose className="text-2xl text-gray-600 cursor-pointer" />
//             </button>
//           </div>

//           {/* Scrollable Form Area */}
//           <div className="flex-1 overflow-y-auto p-5">
//             <AddressForm onSubmit={handleAddAddress} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client"
import { useEffect, useState } from "react";
import AddressCard from "./components/AddressCard";
import AddressDrawer from "@/components/shared/address-drawer/AddressDrawer";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUserProfile } from "@/features/user-profile/userProfileThunks";
import { Address } from "@/features/user-profile/types";

export default function Addresses() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.userProfile);

  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  useEffect(() => {
    if (user?.addresses) setAddresses(user.addresses);
  }, [user]);

  const handleAddAddress = (data: any) => {
    // For demo: local state update
    setAddresses((prev) => [...prev, { id: Date.now().toString(), ...data }]);
    // If using Redux, AddressForm dispatches createAddress, no need to update local state
  };

  return (
    <div className="bg-gray-50 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          Manage Addresses
        </h2>

        <AddressDrawer onAdd={handleAddAddress} buttonLabel="Add a New Address" />

        <div className="space-y-3 mt-4">
          {addresses.map((addr) => (
            <AddressCard key={addr.id} data={addr} />
          ))}
        </div>
      </div>
    </div>
  );
}
