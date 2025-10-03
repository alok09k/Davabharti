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
      className=" px-4 py-1 md:py-2 bg-white rounded-lg hover:border-r hover:border-l border-gray-100 transition cursor-pointer flex flex-col mt-1 md:mt2"
      onClick={() => onClick?.(product)}
      aria-label={`Product card for ${product.name}`}
    >


      {/* Fixed-size Image */}
      <div className="p-4 rounded-xl  border border-gray-200 flex justify-center items-center">
        <div className="relative w-[90px] h-[100px] md:w-[160px] md:h-[170px] rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </div>


      {/* Product Info */}
    <div className="ml-0.8 mt-2 md:mt-4">
     <h2
  className="mt-1.5 md:mt-2 font-semibold text-gray-600 text-start text-[12px] md:text-[16px] line-clamp-2 tracking-[0.03em] word-spacing-[0.5rem]"
>
  {product.name}
</h2>
      <div className="flex flex-col items-start mt-1.5 md:mt-2 tracking-[0.03em] word-spacing-[0.5rem]">
        {discountedPrice ? (
          <>
            <h3 className="text-red-400 font-semibold text-start text-[12px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
              MRP <span className=" line-through">
                ₹{product.price}
              </span>
            </h3>
            <div className="mt-1.4 md:mt-2">
              <span className="text-gray-600 font-bold text-[12px] md:text-[14px] text-start text-[14px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
              ₹{discountedPrice} 
            </span>
            <span className="text-primary font-bold text-[10px] md:text-[12px] ml-[8px] tracking-[0.03em] word-spacing-[0.5rem]">
              ({product.discount}%)
            </span>
            </div>
          </>
        ) : (
          <span className=" text-gray-600 font-bold text-[12px] md:text-[14px] text-start text-[14px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
            ₹{product.price}
          </span>
        )}
      </div>
      <p className="text-[12px] md:text-[14px] text-gray-500 mt-1 tracking-[0.03em] word-spacing-[0.5rem] truncate">
        {product.description}
      </p>
    </div>


    </article>
  );
};

export default ProductCard;





