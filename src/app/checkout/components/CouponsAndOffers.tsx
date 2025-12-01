'use client';
import { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import {
  fetchCustomerOffers,
  applyOffer,
  removeAppliedOffer,
} from '@/features/offers/offerThunks';

import CouponCard from './CouponCard';

export default function CouponsAndOffers({ onClose }: { onClose: () => void }) {
  const dispatch = useAppDispatch();

  const { offers, appliedOffer } = useAppSelector((state) => state.offers);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch offers when modal opens
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    dispatch(fetchCustomerOffers());

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Apply from input
  const handleApply = async (code: string) => {
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    const res: any = await dispatch(applyOffer(code));

    setLoading(false);

    if (res.meta.requestStatus === 'fulfilled') {
      setSuccess(res.payload.message);
      setInput(code);
    } else {
      setError(res.payload || 'Invalid coupon code');
    }
  };

  // Remove coupon
  const handleRemove = async () => {
    await dispatch(removeAppliedOffer());
    setInput('');
    setError(null);
    setSuccess(null);
  };

  // Auto apply from list
  const autoApply = async (code: string) => {
    setInput(code);
    await handleApply(code);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2 sm:px-4">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md sm:max-w-lg md:max-w-xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Coupons & Offers</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition">
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Scroll content */}
        <div className="overflow-y-auto flex-1">

          {/* Input Section */}
          <div className="flex items-center gap-2 p-4 border-b border-gray-200">
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-primary focus:outline-none"
            />

            <button
              disabled={!input.trim()}
              onClick={() => handleApply(input)}
              className={`px-4 py-2 text-sm font-medium rounded-md ${input.trim()
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
            >
              {loading ? 'Applying…' : 'Apply'}
            </button>
          </div>

          {/* Success / Error */}
          {success && (
            <p className="text-green-600 text-sm px-4 py-2 flex items-center gap-2">
              ✓ {success}
            </p>
          )}

          {error && (
            <p className="text-red-600 text-sm px-4 py-2 flex items-center gap-2">
              ✕ {error}
            </p>
          )}

          {/* Remove Coupon */}
          {appliedOffer && (
            <div className="px-4 pb-2">
              <button
                onClick={handleRemove}
                className="text-red-600 text-sm underline"
              >
                Remove Applied Coupon
              </button>
            </div>
          )}

          {/* Coupon List */}
          <div className="p-4">
            <h3 className="text-base font-semibold text-gray-800 mb-4">Available coupons</h3>

            {offers?.map((c) => (
              <CouponCard
                key={c.id}
                code={c.code}
                description={c.description}
                onApply={() => autoApply(c.code)}
              />
            ))}

          </div>
        </div>
      </div>
    </div>
  );
}
