'use client';
import { FaTag } from 'react-icons/fa';

interface CouponCardProps {
  code: string;
  description: string;
  termsLink?: string;
  onApply: () => void;
}

export default function CouponCard({
  code,
  description,
  termsLink = '#',
  onApply,
}: CouponCardProps) {
  return (
    <div className="group relative border border-gray-200 rounded-lg p-4 sm:p-5 mb-4 bg-white hover:shadow-md transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        {/* Left */}
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2 rounded-md bg-blue-50">
            <FaTag className="text-primary text-lg sm:text-xl" />
          </div>

          <div>
            <h3 className="text-primary font-semibold text-base sm:text-lg">{code}</h3>
            <p className="text-sm text-gray-700 mt-1 max-w-md">{description}</p>
            <a href={termsLink} className="text-xs text-primary underline mt-2 inline-block">
              Terms & conditions
            </a>
          </div>
        </div>

        {/* Apply Button */}
        <button
          onClick={onApply}
          className="self-start sm:self-auto border border-primary text-primary hover:bg-primary hover:text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-md transition"
        >
          Apply
        </button>

      </div>

      {/* Subtle glow */}
      <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/40 transition-all duration-300 pointer-events-none"></div>
    </div>
  );
}
