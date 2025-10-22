import { useState } from "react";
import { FaBookmark } from "react-icons/fa";
import noimage from '@/assets/noimage.png'

export interface Product {
  id: string;
  name: string;
  images: string;
  price: number; // final sale price
  mrp?: number; // original price
  discount?: number; // percentage
  description: string;
}

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

const MedicineCardTemp: React.FC<ProductCardProps> = ({ product }) => {
  const [count, setCount] = useState(0);

  // Price Calculation
  const mrp = product?.mrp || product.price;
  const discount = product?.discount || 0;
  const salePrice = mrp - (mrp * discount) / 100;

  return (
    <div className="bg-white rounded-xl p-3 relative transition w-full h-[330px] flex flex-col">
      {/* Wishlist Icon */}
      {/* <button className="absolute top-3 right-3 bg-white p-2 transition">
        <FaBookmark className="text-gray-600 text-lg cursor-pointer" />
      </button> */}

      {/* Product Image */}
      <div className="w-full h-32 sm:h-36 lg:h-40 bg-white rounded-lg flex items-center justify-center overflow-hidden">
        <img
          src={product?.images || "https://www.emedbucket.com/emedpro_img/uploads/product/main/thumb.png"}
          alt={product?.name || "Product Image"}
          className="object-contain h-full w-auto"
        />
      </div>

      {/* Product Info */}
      <div className="mt-2 flex flex-col flex-grow">
        <h3 className="text-gray-800 text-sm font-medium line-clamp-2 leading-snug">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <p className="text-sm font-semibold text-black">
            ₹{salePrice.toFixed(2)}
          </p>
          {discount > 0 && (
            <p className="text-xs text-gray-500 line-through">₹{mrp.toFixed(2)}</p>
          )}
        </div>

        {discount > 1 && (
          <p className="text-sm font-semibold text-pink-700 mt-1">
            {discount}% OFF
          </p>
        )}

        {/* Add / Quantity Buttons */}
        <div className="mt-auto">
          {count === 0 ? (
            <button
              onClick={() => setCount(1)}
              className="bg-primary text-white mt-3 w-full py-2 rounded-full text-base font-semibold cursor-pointer"
            >
              Add +
            </button>
          ) : (
            <div className="mt-3 flex items-center justify-between bg-white rounded-full border border-gray-300">
              <button
                onClick={() => setCount(count - 1)}
                className="px-4 py-2 text-xl font-bold text-gray-700"
              >
                -
              </button>
              <span className="text-lg font-semibold">{count}</span>
              <button
                onClick={() => setCount(count + 1)}
                className="px-4 py-2 text-xl font-bold text-gray-700"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineCardTemp;
