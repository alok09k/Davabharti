"use client";

import { useState } from "react";
import { HiPlus } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import PatientCard from "@/components/shared/card/PacientCard";
import PatientForm from "./components/PacientForm";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  contact: string;
  address: string;
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "1",
      name: "Amit Kumar",
      age: 45,
      gender: "Male",
      contact: "+91 9876543210",
      address:
        "Flat No. 203, Shanti Residency, Boring Road, Patna, Bihar — 800001",
    },
    {
      id: "2",
      name: "Rekha Devi",
      age: 38,
      gender: "Female",
      contact: "+91 9123456789",
      address: "House No. 25, Gola Road, Danapur, Bihar — 801503",
    },
  ]);

  const [showDrawer, setShowDrawer] = useState(false);

  const handleAddPatient = (data) => {
    const newPatient: Patient = { id: Date.now().toString(), ...data };
    setPatients((prev) => [...prev, newPatient]);
    setShowDrawer(false);
  };

  return (
    <div className="bg-gray-50 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Header */}
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          Manage Patients
        </h2>

        {/* Add New Button */}
        <button
          onClick={() => setShowDrawer(true)}
          className="flex items-center gap-2 text-blue-600 font-medium text-sm border border-gray-200 rounded-md px-4 py-3 bg-white hover:bg-blue-50 transition cursor-pointer"
        >
          <HiPlus className="w-5 h-5" />
          ADD A NEW PATIENT
        </button>

        {/* Patient List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {patients.map((p) => (
            <PatientCard key={p.id} patient={p} />
          ))}
        </div>
      </div>

      {/* Slide Drawer */}
      <div
        className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${
          showDrawer ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Overlay */}
        <div
          className={`flex-1 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
            showDrawer
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setShowDrawer(false)}
        ></div>

        {/* Drawer Panel */}
        <div className="w-full sm:w-[400px] md:w-[480px] bg-white h-full shadow-2xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Add New Patient
            </h3>
            <button
              onClick={() => setShowDrawer(false)}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <IoClose className="text-2xl text-gray-600 cursor-pointer" />
            </button>
          </div>

          {/* Form */}
          <div className="flex-1 overflow-y-auto p-5">
            <PatientForm onSubmit={handleAddPatient} />
          </div>
        </div>
      </div>
    </div>
  );
}  