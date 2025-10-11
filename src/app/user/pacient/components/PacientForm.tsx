"use client";

import { useForm } from "react-hook-form";
import { useAppDispatch } from "@/store/hooks";
import { createPatient } from "@/features/patient/patientThunks"; // optional — if you later integrate Redux

export interface PatientFormValues {
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  contact: string;
  address: string;
}

export default function PatientForm({
  onSubmit,
}: {
  onSubmit?: (data: PatientFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PatientFormValues>();

  const dispatch = useAppDispatch();

  const handleFormSubmit = (data: PatientFormValues) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* 👤 Name & Age */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="text-sm text-gray-700">Full Name *</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter full name"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Age */}
        <div>
          <label className="text-sm text-gray-700">Age *</label>
          <input
            type="number"
            {...register("age", {
              required: "Age is required",
              min: { value: 1, message: "Enter valid age" },
            })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
            placeholder="Enter age"
          />
          {errors.age && (
            <p className="text-xs text-red-500 mt-1">{errors.age.message}</p>
          )}
        </div>
      </div>

      {/* 🚻 Gender */}
      <div>
        <label className="text-sm text-gray-700">Gender *</label>
        <select
          {...register("gender", { required: "Gender is required" })}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none bg-white"
        >
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender && (
          <p className="text-xs text-red-500 mt-1">{errors.gender.message}</p>
        )}
      </div>

      {/* 📞 Contact */}
      <div>
        <label className="text-sm text-gray-700">Contact Number *</label>
        <input
          {...register("contact", {
            required: "Contact number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit number",
            },
          })}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
          placeholder="Enter contact number"
        />
        {errors.contact && (
          <p className="text-xs text-red-500 mt-1">
            {errors.contact.message}
          </p>
        )}
      </div>

      {/* 🏠 Address */}
      <div>
        <label className="text-sm text-gray-700">Address *</label>
        <textarea
          {...register("address", { required: "Address is required" })}
          rows={3}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:border-primary outline-none"
          placeholder="Flat / House No. / Area / City / State"
        ></textarea>
        {errors.address && (
          <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>
        )}
      </div>

      {/* 💾 Submit Button */}
      <button
        type="submit"
        className="w-full mt-4 bg-primary text-white font-medium text-sm py-2.5 rounded-md hover:bg-primary/90 transition cursor-pointer"
      >
        Save Patient
      </button>
    </form>
  );
}
