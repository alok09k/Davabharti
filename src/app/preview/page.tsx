'use client';
import PrescriptionSection from '@/components/shared/prescription-section/PrescriptionSection';
import Loader from '@/components/ui/loader';
import { clearCart } from '@/features/cart/cartSlice';
import { fetchCart } from '@/features/cart/cartThunks';
import { CartItem } from '@/features/cart/types';
import { createProductOrder, fetchDeliveryCharge } from '@/features/order/orderThunks';
import type { CreateProductOrderPayload, DeliveryAddress } from '@/features/order/types';
import { clearSelectedFamilyMemberForOrder } from '@/features/user-profile/userProfileSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { GoArrowLeft } from "react-icons/go";
import PreviewCard from './components/PreviewCard';

interface BillingSummaryForm {
  paymentOption: 'Online' | 'COD'; // ⚠️ match API
}

export default function PreviewPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { control, handleSubmit, watch } = useForm<BillingSummaryForm>({
    defaultValues: { paymentOption: 'Online' }, // ⚠️ match API
  });

  const selectedPayment = watch('paymentOption');
  const { carts, loading } = useAppSelector((state) => state.cart);
  const { selectedAddressForOrder, selectedFamilyMemberForOrder } = useAppSelector((state) => state.userProfile);
  const { orderSelectedPrescription } = useAppSelector((state) => state.prescription);
  const currentCart = carts?.[0];
  const address = selectedAddressForOrder;

  useEffect(() => {
    dispatch(fetchCart());
    dispatch(fetchDeliveryCharge());
  }, [dispatch]);

  const { deliveryCharges } = useAppSelector((state) => state.order);



  // const confirmOrderHandler = async (data: BillingSummaryForm) => {
  //   if (!currentCart || !address) {
  //     console.error('Missing cart or address');
  //     return;
  //   }

  //   console.log('💰 Payment method from form data:', data.paymentOption); // This should show 'COD'

  //   // ✅ Create clean deliveryAddress with ONLY the required fields
  //   const sanitizedAddress: DeliveryAddress = {
  //     name: address.name,
  //     phone_number: address.phone_number,
  //     address_line_1: address.address_line_1,
  //     address_line_2: address.address_line_2,
  //     city_district: address.city_district,
  //     pincode: address.pincode,
  //     state: address.state
  //   };

  //   // ✅ Create complete payload matching the backend requirements
  //   const payload: CreateProductOrderPayload = {
  //     deliveryDate: null,
  //     deliveryAddress: sanitizedAddress,
  //     discountAmount: 0, // Set appropriate discount if any
  //     paymentMethod: data.paymentOption, // ✅ Use the payment option from form data
  //     items: currentCart.items.map((item) => ({
  //       medicineId: item.medicine.id,
  //       quantity: item.quantity,
  //     })),
  //     familyMemberIds: selectedFamilyMemberForOrder || [],
  //     prescription: orderSelectedPrescription?.length > 0 ? orderSelectedPrescription : undefined,
  //   };

  //   console.log('📦 Final order payload:', payload);
  //   console.log('🔍 Payment method in payload:', payload.paymentMethod); // This should be 'COD'

  //   try {
  //     const order = await dispatch(createProductOrder(payload)).unwrap();
  //     console.log('✅ Order created successfully:', order);
  //      dispatch(clearCart());

  //     if (data.paymentOption === 'COD') {
  //       console.log('🚚 COD selected - redirecting to orders page');
  //       router.push('/user/orders');
  //       return;
  //     }

  //     // Online payment flow...
  //     const returnUrl = `${window.location.origin}/payment/success`;
  //     console.log('🌐 Initiating payment with returnUrl:', returnUrl);

  //     const paymentData = await initiatePaymentApi(order.orderId, returnUrl);

  //     if (paymentData?.html) {
  //       document.open();
  //       document.write(paymentData.html);
  //       document.close();
  //     } else {
  //       router.push('/payment/failed');
  //     }
  //   } catch (error) {
  //     console.error('💥 Order creation failed:', error);
  //     router.push('/payment/failed');
  //   }
  // };

  const confirmOrderHandler = async (data: BillingSummaryForm) => {
    if (!currentCart || !address) {
      console.error('Missing cart or address');
      return;
    }

    console.log('💰 Payment method from form data:', data.paymentOption);

    // STEP 1️⃣ – Immediately open a blank window (Safari allows this)
    let payWindow: Window | null = null;
    if (data.paymentOption !== "COD") {
      payWindow = window.open("", "_blank"); // EMPTY POPUP CREATED ON USER CLICK
    }

    // Prepare address
    const sanitizedAddress: DeliveryAddress = {
      name: address.name,
      phone_number: address.phone_number,
      address_line_1: address.address_line_1,
      address_line_2: address.address_line_2,
      city_district: address.city_district,
      pincode: address.pincode,
      state: address.state,
    };

    const payload: CreateProductOrderPayload = {
      deliveryDate: null,
      deliveryAddress: sanitizedAddress,
      discountAmount: 0,
      paymentMethod: data.paymentOption,
      items: currentCart.items.map((item) => ({
        medicineId: item.medicine.id,
        quantity: item.quantity,
      })),
      familyMemberIds: selectedFamilyMemberForOrder || [],
      prescription:
        orderSelectedPrescription?.length > 0
          ? orderSelectedPrescription
          : undefined,
    };

    console.log("📦 Final order payload:", payload);

    try {
      const order = await dispatch(createProductOrder(payload)).unwrap();
      console.log("✅ Order created successfully:", order);

      dispatch(clearCart());
      dispatch(clearSelectedFamilyMemberForOrder());

      if (data.paymentOption === 'COD') {
        console.log('🚚 COD selected - redirecting to orders page');
        router.push('/user/orders');
        return;
      }

      // STEP 2️⃣ – Redirect the already-opened popup to payment URL
      const paymentUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/payment/initiate?orderId=${order.orderId}`;

      console.log("🔄 Opening payment gateway:", paymentUrl);

      if (payWindow) {
        payWindow.location.href = paymentUrl;  // SAFARI-SAFE REDIRECT
      }

    } catch (error) {
      console.error("💥 Order creation failed:", error);

      if (payWindow) payWindow.close();

      router.push("/payment/failed");
    }
  };



  if (loading)
    return (
      <div className="flex items-center justify-center w-full h-[60vh]">
        <Loader />
      </div>
    );

  if (!carts || carts.length === 0) {
    return <div className="text-center py-10">Your cart is empty.</div>;
  }

  const subTotal = Number(currentCart?.sub_total || 0);
  const shipping = subTotal < (deliveryCharges?.min_purchase_amount) ? Number(deliveryCharges?.amount) : 0;
  const total = subTotal + shipping;

  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-2xl sm:px-6 sm:py-5 lg:max-w-6xl lg:px-8">
        {/* Back Button */}
        <div className="flex items-center pt-5">
          <Link href="/checkout">
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md shadow-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 cursor-pointer"
            >
              <GoArrowLeft className="text-lg" />
              <span className="font-medium">Back</span>
            </button>
          </Link>
        </div>

        {/* Products */}
        <div className="mt-6">
          <h2 className="sr-only">Products purchased</h2>
          <div className="space-y-4">
            {currentCart.items.map((item: CartItem) => (
              <PreviewCard
                key={item.id}
                item={{
                  ...item,
                  medicine: {
                    ...item.medicine,
                    images: item.medicine.images ?? [], // ✅ fallback
                  },
                }}
              />
            ))}
          </div>
        </div>

        {/* Prescription Section */}
        <div className="my-5">
          <PrescriptionSection />
        </div>

        {/* Billing Section */}
        <div className="mt-6">
          <form

            onSubmit={handleSubmit(confirmOrderHandler)}


            className="bg-white px-4 py-6 sm:rounded-lg sm:px-6 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8 lg:py-4"
          >
            {/* 🏠 Address & Payment */}
            <dl className="grid grid-cols-2 gap-6 text-sm md:gap-x-8 lg:col-span-7">
              {/* Delivery Address */}
              <div>
                <dt className="font-medium text-gray-900">Delivery address</dt>
                <dd className="mt-3 text-gray-500 leading-relaxed">
                  <span className="block font-semibold text-gray-800">{address?.name}</span>
                  {address?.address_line_1 && <span className="block">{address.address_line_1}</span>}
                  {address?.address_line_2 && <span className="block">{address.address_line_2}</span>}
                  <span className="block">{address?.city_district} - {address?.pincode}</span>
                  <span className="block">{address?.state}</span>
                  <span className="block text-gray-600 text-xs mt-1">+91 {address?.phone_number}</span>
                </dd>
              </div>

              {/* Payment Option */}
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
                            value="Online"
                            checked={field.value === 'Online'}
                            onChange={() => field.onChange('Online')}
                            className="text-primary focus:ring-primary"
                          />
                          <span className="text-gray-700 text-sm">Online Payment</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="COD"
                            checked={field.value === 'COD'}
                            onChange={() => field.onChange('COD')}
                            className="text-primary focus:ring-primary"
                          />
                          <span className="text-gray-700 text-sm">Cash on Delivery (COD)</span>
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
                <dd className="font-medium text-gray-900">₹{subTotal.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="text-gray-600">Shipping</dt>
                <dd className="font-medium text-gray-900">₹{shipping.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between py-4">
                <dt className="text-gray-600">Tax</dt>
                <dd className="font-medium text-gray-900">₹0.00</dd>
              </div>
              <div className="flex items-center justify-between pt-4">
                <dt className="font-semibold text-gray-900">Order Total</dt>
                <dd className="font-semibold text-primary">₹{total.toFixed(2)}</dd>
              </div>

              {/* Confirm Order Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-primary text-white text-sm font-medium py-3 rounded-lg cursor-pointer transition-all"
                >
                  Confirm Order
                </button>
              </div>
            </dl>
          </form>
        </div>
      </div>
    </div>
  );
}
