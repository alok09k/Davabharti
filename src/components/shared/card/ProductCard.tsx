import React from "react";
import Image from "next/image";

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  discount?: number;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
    console.log(product)
  const discountedPrice = product.discount
    ? (product.price - (product.price * product.discount) / 100).toFixed(2)
    : null;

  return (
    <article
      className=" px-4 py-6 bg-white rounded-lg hover:border-r hover:border-l border-gray-100 transition cursor-pointer flex flex-col"
      onClick={() => onClick?.(product)}
      aria-label={`Product card for ${product.name}`}
    >


      {/* Fixed-size Image */}
      <div className="p-6 rounded-xl shadow border border-gray-100 flex justify-center items-center">
        <div className="relative w-[110px] h-[130px] md:w-[150px] md:h-[170px] rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </div>


      {/* Product Info */}
    <div className="ml-0.8">
      
      <h2 className="mt-2 font-semibold text-gray-600 text-start text-base md:text-xl truncate ">
        {product.name}
      </h2>
      <div className="flex flex-col items-start mt-2">
        {discountedPrice ? (
          <>
            <h3 className="text-gray-400 font-semibold">
              MRP <span className=" line-through">
                ₹{product.price}
              </span>
            </h3>
            <div className="mt-1">
              <span className="text-gray-600 font-bold text-sm md:text-xl">
              ₹{discountedPrice} 
            </span>
            <span className="text-primary font-bold text-sm md:text-xl ml-[8px]">
              ({product.discount}%)
            </span>
            </div>
          </>
        ) : (
          <span className=" text-gray-600 font-bold text-sm md:text-xl">
            ₹{product.price}
          </span>
        )}
      </div>
      <p className="text-xs md:text-base text-gray-500 mt-1 truncate">
        {product.description}
      </p>
    </div>


    </article>
  );
};

export default ProductCard;





