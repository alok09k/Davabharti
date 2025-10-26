'use client';

import { useForm } from "react-hook-form";
import { setShowReturnDrawer } from "@/features/user-profile/userProfileSlice";
import { useAppDispatch } from "@/store/hooks";
import { IoCloudUploadOutline } from "react-icons/io5";
import UploadCard from "@/app/(order-now)/select-prescription/components/UploadCard";

interface ReturnFormProps {
    onSubmit: (data: any) => void;
}

const onUploadClick = () => {
    console.log("Upload clicked");
};

export default function ReturnForm({ onSubmit }: ReturnFormProps) {
    const { register, handleSubmit } = useForm();
    const dispatch = useAppDispatch();

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Upload Box */}
            <div className="flex justify-start">
                <div
                    onClick={onUploadClick}
                    className="flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 cursor-pointer hover:border-primary hover:bg-primary/5 transition"
                >
                    <IoCloudUploadOutline className="text-xl text-gray-600" />
                    <span className="text-sm text-gray-700">Upload Return Proof</span>
                </div>
            </div>
            <UploadCard />

            {/* Reason */}
            <div>
                <label className="block text-sm font-medium mb-1">Reason *</label>
                <textarea
                    {...register("reason", { required: true })}
                    className="border border-gray-300 rounded-md w-full px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    placeholder="Write return reason..."
                    rows={3}
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:bg-primary/90 transition cursor-pointer"
            >
                Submit Return
            </button>

            {/* Cancel */}
            <button
                type="button"
                onClick={() => dispatch(setShowReturnDrawer(false))}
                className="w-full bg-gray-200 py-2.5 rounded-md hover:bg-gray-300 transition cursor-pointer"
            >
                Cancel
            </button>
        </form>
    );
}
