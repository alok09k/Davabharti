"use client";
import { useForm, Controller } from "react-hook-form";
interface BillingSummaryForm {
    paymentOption: "online" | "cod";
}
import PreviewCard from "./components/PreviewCard"
import Link from "next/link";
import PrescriptionSection from "@/components/shared/prescription-section/PrescriptionSection";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect } from "react";
import { fetchCart } from "@/features/cart/cartThunks";
import { CartItem } from "@/features/cart/types";


const medicines: Medicine[] = [
    {
        id: 1,
        name: "Shelcal 500 Tablet",
        description: "Helps maintain calcium levels and bone strength.",
        packaging: "Strip of 15 tablets",
        price: 95,
        quantity: 2,
        imageSrc: "/images/shelcal.webp",
        imageAlt: "Shelcal 500 tablet",
    },
    {
        id: 2,
        name: "Dolo 650 Tablet",
        description: "Used for fever and mild pain relief.",
        packaging: "Strip of 15 tablets",
        price: 35,
        quantity: 1,
        imageSrc: "/images/dolo650.webp",
        imageAlt: "Dolo 650 tablet",
    },
];

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

export default function preview() {


    const { control, handleSubmit, watch } = useForm<BillingSummaryForm>({
        defaultValues: {
            paymentOption: "online",
        },
    });

    const selectedPayment = watch("paymentOption");

    const onSubmit = (data: BillingSummaryForm) => {
        console.log("Payment Option Selected:", data.paymentOption);
    };

    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(fetchCart());
    }, [])

    const { carts } = useAppSelector((state) => state.cart);
    const currentCart = carts[0];

    const { selectedAddressForOrder } = useAppSelector((state) => state.userProfile);
    const address = selectedAddressForOrder;
    console.log('selectedAddress', selectedAddressForOrder);

    if (!carts || carts.length === 0) {
        return <div className="text-center py-10">Your cart is empty.</div>;
    }

    return (
        <div className="bg-gray-50">
            <div className="mx-auto max-w-2xl  sm:px-6 sm:py-5 lg:max-w-6xl lg:px-8">

                {/* Products */}
                <div className="mt-6">
                    <h2 className="sr-only">Products purchased</h2>

                    <div className="space-y-4">
                        {currentCart.items.map((item: CartItem) => (
                            <PreviewCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                {/* Prescription section */}
                <div className="my-5">
                    <PrescriptionSection />
                </div>

                {/* Billing */}
                <div className="mt-6">
                    <h2 className="sr-only">Billing Summary</h2>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="bg-white px-4 py-6 sm:rounded-lg sm:px-6 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8 lg:py-4"
                    >
                        {/* 🏠 Delivery Address & Payment Option */}
                        <dl className="grid grid-cols-2 gap-6 text-sm md:gap-x-8 lg:col-span-7">
                            {/* Delivery Address */}
                            <div>
                                <dt className="font-medium text-gray-900">Delivery address</dt>
                                <dd className="mt-3 text-gray-500 leading-relaxed">
                                    <span className="block font-semibold text-gray-800">
                                        {address.name}
                                    </span>
                                    {address.address_line_1 && (
                                        <span className="block">{address.address_line_1}</span>
                                    )}
                                    {address.address_line_2 && (
                                        <span className="block">{address.address_line_2}</span>
                                    )}
                                    <span className="block">
                                        {address.city_district} - {address.pincode}
                                    </span>
                                    <span className="block">{address.state}</span>
                                    <span className="block text-gray-600 text-xs mt-1">
                                        +91 {address.phone_number}
                                    </span>
                                </dd>
                            </div>

                            {/* Payment Option (Radio) */}
                            <div>
                                <dt className="font-medium text-gray-900 mb-3">Payment Option</dt>
                                <dd className="flex flex-col gap-2">
                                    <Controller
                                        name="paymentOption"
                                        control={control}
                                        render={({ field }) => (
                                            <div className="space-y-2">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        value="online"
                                                        checked={field.value === "online"}
                                                        onChange={() => field.onChange("online")}
                                                        className="text-primary focus:ring-primary"
                                                    />
                                                    <span className="text-gray-700 text-sm">Online Payment</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        value="cod"
                                                        checked={field.value === "cod"}
                                                        onChange={() => field.onChange("cod")}
                                                        className="text-primary focus:ring-primary"
                                                    />
                                                    <span className="text-gray-700 text-sm">
                                                        Cash on Delivery (COD)
                                                    </span>
                                                </label>
                                            </div>
                                        )}
                                    />
                                </dd>
                            </div>
                        </dl>

                        {/* 💰 Billing Summary */}
                        <dl className="mt-8 divide-y divide-gray-200 text-sm lg:col-span-5 lg:mt-0">
                            <div className="flex items-center justify-between pb-4">
                                <dt className="text-gray-600">Subtotal</dt>
                                <dd className="font-medium text-gray-900">₹{currentCart?.sub_total}</dd>
                            </div>
                            <div className="flex items-center justify-between py-4">
                                <dt className="text-gray-600">Shipping</dt>
                                <dd className="font-medium text-gray-900">₹0.00</dd>
                            </div>
                            <div className="flex items-center justify-between py-4">
                                <dt className="text-gray-600">Tax</dt>
                                <dd className="font-medium text-gray-900">₹0.00</dd>
                            </div>
                            <div className="flex items-center justify-between pt-4">
                                <dt className="font-semibold text-gray-900">Order Total</dt>
                                <dd className="font-semibold text-indigo-600">₹{currentCart?.sub_total}</dd>
                            </div>

                            {/* ✅ Confirm Order Button */}
                            <div className="pt-6">
                                <Link href='/thanku'>
                                    <button
                                        onClick={() => alert("Order Confirmed ✅")}
                                        className="w-full bg-primary text-white text-sm font-medium py-3 rounded-lg cursor-pointer transition-all"
                                    >
                                        Confirm Order
                                    </button>
                                </Link>
                            </div>
                        </dl>

                    </form>
                </div>
            </div>
        </div>
    )
}
