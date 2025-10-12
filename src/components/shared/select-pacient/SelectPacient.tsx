"use client";

import { useEffect, useState } from "react";
import PatientCard from "@/components/shared/card/PacientCard";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFamilyMembers } from "@/features/user-profile/userProfileThunks";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  contact: string;
  address: string;
}

export default function SelectPatient() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  // 🧍 Dummy patients (later replace with real data from user profile)
  const patients: Patient[] = [
    {
      id: "1",
      name: "Amit Kumar",
      age: 45,
      gender: "Male",
      contact: "+91 9876543210",
      address: "Patna, Bihar",
    },
    {
      id: "2",
      name: "Rekha Devi",
      age: 38,
      gender: "Female",
      contact: "+91 9123456789",
      address: "Gaya, Bihar",
    },
    {
      id: "3",
      name: "Rohan Kumar",
      age: 18,
      gender: "Male",
      contact: "+91 8080808080",
      address: "Muzaffarpur, Bihar",
    },
  ];

      const dispatch = useAppDispatch();
      useEffect(() => {
          dispatch(fetchFamilyMembers());
      }, [])
  
      const { familyMembers } = useAppSelector((state) => state.userProfile);

  return (
    <section className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-7">
      {/* Title */}
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
        Select Patient
      </h2>

      {/* Add New Button (inline content width, not full width) */}
        <button
          type="button"
          className="flex items-center gap-2 text-sm my-6 font-medium text-blue-600 border border-blue-200 bg-blue-50 px-4 py-2 rounded-md hover:bg-blue-100 transition cursor-pointer"
        >
          + Add New Patient
        </button>

      {/* Patient Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {familyMembers.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            selected={selectedPatient === patient.id}
            onSelect={(id) => setSelectedPatient(id)}
            showRadio={true}
          />
        ))}
      </div>

      {/* Selected Patient Summary */}
      {selectedPatient && (
        <div className="mt-5 bg-primary/5 border border-primary text-primary text-sm rounded-md px-4 py-3">
          ✅{" "}
          <span className="font-medium text-primary">Selected Patient:</span>{" "}
          {patients.find((p) => p.id === selectedPatient)?.name}
        </div>
      )}
    </section>
  );
}
