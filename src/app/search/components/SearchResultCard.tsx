"use client";

import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface Medicine {
  id: string;
  product_name: string;
  sale_price: number;
  images?: string[];
  slug?: string; // for SEO-friendly URL
}

/**
 * A reusable card that displays a single medicine item in the search results.
 * - Uses semantic <article> for SEO
 * - Accessible with role="listitem"
 * - Lazy-loaded optimized Next.js <Image>
 */
const SearchResultCard: FC<{ medicine: Medicine }> = ({ medicine }) => {
  const imageSrc = medicine?.images?.[0] ?? "/medicines/placeholder.jpg";
  const productUrl = medicine.slug
    ? `/medicine/${medicine.slug}`
    : `/medicine/${medicine.id}`;

  return (
    <article
      className="group flex flex-col border border-gray-200 rounded-2xl p-3 hover:shadow-md hover:border-gray-300 transition"
      role="listitem"
    >
      <Link href={productUrl} aria-label={`View details for ${medicine.product_name}`}>
        <div className="relative w-full h-48 flex items-center justify-center overflow-hidden rounded-lg bg-white">
          <Image
            src={imageSrc}
            alt={medicine.product_name || "Medicine image"}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 200px"
            className="object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </div>

        <div className="mt-3 space-y-1">
          <h2
            className="font-medium text-gray-800 text-sm line-clamp-2 group-hover:text-blue-600"
            title={medicine.product_name}
          >
            {medicine.product_name}
          </h2>

          <p className="text-gray-700 font-semibold text-sm">
            ₹{Number(medicine.sale_price).toFixed(2)}
          </p>
        </div>
      </Link>
    </article>
  );
};

export default SearchResultCard;
