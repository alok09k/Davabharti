"use client";
import { useForm } from "react-hook-form";
import { FaPen } from "react-icons/fa";
import { FaUserLarge } from "react-icons/fa6";

interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  bloodgroup: string;
  bio: string;
}

export default function UserAccountSettings() {
  const { register, handleSubmit } = useForm<ProfileFormData>({
    defaultValues: {
      firstName: "Vũ Doãn",
      lastName: "Dũng",
      email: "vudungit92@gmail.com",
      phone: "+91 9876543215",
      gender: "Male",
      bloodgroup: "B+",
      bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore vero enim error similique quia numquam ullam corporis officia odio repellendus aperiam consequatur laudantium porro voluptatibus, itaque laboriosam veritatis voluptatum distinctio!",
    },
  });

  const onSubmit = (data: ProfileFormData) => console.log(data);

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-5xl bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-8"
      >
        {/* Profile Image */}
        <div className="flex flex-col items-center md:items-start md:w-1/3">
          <div className="relative">
            <FaUserLarge className="w-32 h-32 text-gray-400 border-4 border-white rounded-full shadow-md" />

          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Account Settings</h3>
          <p className="text-sm text-gray-500">Manage your personal details</p>
        </div>

        {/* Form Fields */}
        <div className="md:w-2/3 w-full space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">First Name *</label>
              <input
                {...register("firstName")}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Last Name *</label>
              <input
                {...register("lastName")}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Email *</label>
              <input
                {...register("email")}
                type="email"
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Phone Number *</label>
              <input
                {...register("phone")}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Gender</label>
              <input
                {...register("gender")}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Blood Group</label>
              <input
                {...register("bloodgroup")}
                className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea
              {...register("bio")}
              rows={3}
              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:border-primary focus:ring-primary outline-none resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-md font-medium text-sm hover:opacity-90 transition"
            >
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
