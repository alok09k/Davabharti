'use client'
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const products = [
  {
    id: 1,
    name: "Face cream",
    price: "₹100",
    description: "Orange & Aloe Vera",
    image: "https://pagedone.io/asset/uploads/1700726158.png",
  },
  {
    id: 2,
    name: "Plastic bottle",
    price: "₹40",
    description: "Black color",
    image: "https://pagedone.io/asset/uploads/1700726174.png",
  },
  {
    id: 3,
    name: "Men cream",
    price: "₹100",
    description: "Aloe Vera and Neem",
    image: "https://pagedone.io/asset/uploads/1700726191.png",
  },
  {
    id: 4,
    name: "Cold Perfume",
    price: "₹100",
    description: "White perfume",
    image: "https://pagedone.io/asset/uploads/1700726207.png",
  },
  {
    id: 5,
    name: "Luxury Soap",
    price: "$20",
    description: "Lavender fragrance",
    image: "https://pagedone.io/asset/uploads/1700726210.png",
  },
  {
    id: 6,
    name: "Hair Oil",
    price: "$15",
    description: "Coconut & Almond",
    image: "https://pagedone.io/asset/uploads/1700726222.png",
  },
  {
    id: 7,
    name: "Shampoo",
    price: "$25",
    description: "Herbal extracts",
    image: "https://pagedone.io/asset/uploads/1700726234.png",
  },
  {
    id: 8,
    name: "Body Lotion",
    price: "$30",
    description: "Moisturizing Aloe",
    image: "https://pagedone.io/asset/uploads/1700726248.png",
  },
];

// ✅ Custom arrow components
const NextArrow = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
               bg-gray-400 text-white p-3 rounded-full shadow-md 
               transition
               opacity-100 md:opacity-0 md:group-hover:opacity-100"
  >
    <FaArrowRight />
  </button>
);

const PrevArrow = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
               bg-gray-400 text-white p-3 rounded-full shadow-md 
               transition
               opacity-100 md:opacity-0 md:group-hover:opacity-100"
  >
    <FaArrowLeft />
  </button>
);


const ProductCard = () => {
  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024, // laptop and below
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640, // mobile devices
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 group relative">
        <div className="flex item-center justify-between">
          <h2 className="font-manrope font-bold text-4xl text-black mb-8 max-lg:text-center">
            Product list
          </h2>
          <button className="bg-primary text-white px-6 h-10 rounded-sm cursor-pointer">See all</button>
        </div>

        {/* ✅ Arrows now detect group-hover */}
        <Slider {...settings}>
          {products.map((product) => (
            <div
              key={product.id}
              className="mx-auto cursor-pointer bg-white transition-all duration-500 p-4"
            >
              <div className="">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square rounded-xl object-cover "
                />
              </div>
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h6 className="font-semibold text-xl leading-8 text-black transition-all duration-500 hover:text-indigo-600">
                    {product.name}
                  </h6>
                  <h6 className="font-semibold text-xl leading-8 text-indigo-600">
                    {product.price}
                  </h6>
                </div>
                <p className="mt-2 font-normal text-sm leading-6 text-gray-500">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default ProductCard;
