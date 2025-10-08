"use client";
import { useAuth } from "@/features/auth/hook/useAuth";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { FaPen } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";

interface ProfileFormData {
  name: string;
  dob: string;
  email: string;
  phone: string;
  gender: string;
  bloodgroup: string;
  bio: string;
}

export default function UserAccountSettings() {
  const { user } = useAuth();

  const { register, handleSubmit, reset } = useForm<ProfileFormData>({
    defaultValues: {
      name: "",
      dob: "",
      email: "",
      phone: "",
      gender: "",
      bloodgroup: "",
      bio: "",
    },
  });

  // 🧠 Just this one addition: repopulate form when user loads
  useEffect(() => {
    if (user) reset({
      name: user.name || "",
      dob: user.dob || "",
      email: user.email || "",
      phone: user.phone_number || "",
      gender: user.gender || "",
      bloodgroup: "B+",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    });
  }, [user, reset]);

  const onSubmit = (data: ProfileFormData) => console.log(data);

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-5xl bg-white rounded-md border-1 border-gray-200  p-6 md:p-10 flex flex-col md:flex-row gap-8"
      >
        <div className="flex flex-col items-center md:items-start md:w-1/3">
          <FaUserLarge className="w-32 h-32 text-gray-400 border-4 border-white rounded-full shadow-md" />
          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            Account Settings
          </h3>
          <p className="text-sm text-gray-500">Manage your personal details</p>
        </div>

        <div className="md:w-2/3 w-full space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Name *</label>
              <input {...register("name")} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">DOB *</label>
              <input {...register("dob")} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Email *</label>
              <input {...register("email")} type="email" className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Phone *</label>
              <input {...register("phone")} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Gender</label>
              <input {...register("gender")} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Blood Group</label>
              <input {...register("bloodgroup")} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea {...register("bio")} rows={3} className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm resize-none" />
          </div>

          <div className="flex gap-3 mt-6">
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-md text-sm font-medium">
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
