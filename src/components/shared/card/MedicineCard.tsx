import { AiOutlineShoppingCart } from 'react-icons/ai';
import { IoStar } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

interface MedicineCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: string;         // Sale price
    mrp?: string;          // Original price (optional)
    discount?: string;     // Discount string like "10% OFF" (optional)
    rating: number;
    reviewCount: number;
    imageSrc: string;
    imageAlt: string;
    href: string;
  };
}
const MedicineCard: React.FC<MedicineCardProps> = ({ product }) => {
  
   const router = useRouter();
  const handleClick  = (id : string) => {
    router.push(`/medicines/${id}`);
  }

  return (
    <div className="group relative border-r border-b border-gray-200 p-2 sm:p-4 md:p-6 " onClick={() => handleClick(product.id)}>
      {/* Image + Cart */}
      <div className="relative">
        <img
          alt={product.imageAlt}
          src={product.imageSrc}
          className="aspect-square rounded-lg bg-gray-200 object-cover group-hover:opacity-75"
        />
        <AiOutlineShoppingCart className="absolute top-2 sm:top-3 right-2 sm:right-3 text-2xl sm:text-4xl p-1.5 bg-white rounded-full shadow cursor-pointer hover:bg-gray-100" />
      </div>

      {/* Content */}
      <div className="pt-2 sm:pt-4 pb-2 sm:pb-4 text-left">
        <h3 className="text-sm sm:text-md md:text-base font-medium text-gray-700 line-clamp-2 tracking-[0.03em] word-spacing-[0.5rem]  ">
          <a href={product.href}>
            <span aria-hidden="true" className="absolute inset-0" />
            {product.name}
          </a>
        </h3>
        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>
          {/* Rating */}
          <div className='mt-1 sm:mt-2 flex gap-2 items-center'>
            <div className="max-w-[50px] flex bg-green-600 items-center rounded px-3 py-0.5 space-x-0.5 justify-center">
           
            <p className="text-sm sm:text-base md:text-base font-medium text-white pt-0.5">
              {product.rating}
            </p>
             <IoStar className='text-white text-sm sm:text-base md:text-base ' />
          </div>
           <div>
            <p className='text-gray-500 text-sm sm:text-base md:text-base'>90 ratings</p>
           </div>
          </div>
        <div className={`mt-2 sm:mt-3 flex  justify-between`}>
          {/* Price */}
         {product.discount ? (
          <div className='flex flex-col mt-1 sm:mt-2'>
            <h3 className="text-red-400 font-semibold text-start text-[12px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
              MRP <span className=" line-through">
                {product.mrp}
              </span>
            </h3>
            <div className="mt-1.4 md:mt-2">
              <span className="text-gray-600 font-bold text-[12px] md:text-[14px] text-start text-[14px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
              {product.price} 
            </span>
            <span className="text-primary font-bold text-[10px] md:text-[12px] ml-[8px] tracking-[0.03em] word-spacing-[0.5rem]">
              ({product.discount}%)
            </span>
            </div>
          </div>
        ) : (
          <span className=" text-gray-600 font-bold text-[12px] md:text-[14px] text-start text-[14px] md:text-[16px] tracking-[0.03em] word-spacing-[0.5rem]">
            {product.price}
          </span>
        )}
        </div>
      </div>
    </div>
  );
};

export default MedicineCard;
