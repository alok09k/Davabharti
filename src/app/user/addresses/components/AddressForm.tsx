"use client";
import { useForm } from "react-hook-form";

export interface AddressFormValues {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  tag: string;
}

export default function AddressForm({
  onSubmit,
}: {
  onSubmit: (data: AddressFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressFormValues>();

  const handleFormSubmit = (data: AddressFormValues) => {
    console.log('data', data);
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-700">Full Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm text-gray-700">Phone</label>
          <input
            {...register("phone", {
              required: "Phone is required",
              pattern: { value: /^[0-9]{10}$/, message: "Invalid number" },
            })}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-700">Address</label>
        <textarea
          {...register("address", { required: "Address is required" })}
          rows={2}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm text-gray-700">City</label>
          <input
            {...register("city")}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm text-gray-700">State</label>
          <input
            {...register("state")}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm text-gray-700">Pincode</label>
          <input
            {...register("pincode")}
            className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-700">Tag</label>
        <select
          {...register("tag")}
          className="w-full mt-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option>Home</option>
          <option>Office</option>
          <option>Hostel</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full mt-4 bg-primary text-white font-medium text-sm py-2.5 rounded-md hover:bg-blue-700 transition"
      >
        Save Address
      </button>
    </form>
  );
}
