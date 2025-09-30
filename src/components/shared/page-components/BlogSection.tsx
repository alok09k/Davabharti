"use client";

import { useRef } from "react";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Link from "next/link";

const blogData = [
  {
    id: 1,
    title: "Clever ways to invest in product to organize your portfolio",
    description:
      "Discover smart investment strategies to streamline and organize your portfolio. Explore innovative approaches to optimize your...",
    image: "https://pagedone.io/asset/uploads/1696244059.png",
  },
  {
    id: 2,
    title: "How to grow your profit through systematic investment with us",
    description:
      "Unlock the power of systematic investment with us and watch your profits soar. Our expert team will guide you on the path to financial..",
    image: "https://pagedone.io/asset/uploads/1696244074.png",
  },
  {
    id: 3,
    title: "Top 10 trends shaping the future of business strategy",
    description:
      "Stay ahead of the curve with these powerful insights into the latest business strategy trends you can't afford to ignore...",
    image: "https://pagedone.io/asset/uploads/1696244059.png",
  },
  {
    id: 4,
    title: "Master your time: Essential productivity hacks revealed",
    description:
      "Boost efficiency with these proven productivity hacks. Learn how to maximize your output and reduce wasted time...",
    image: "https://pagedone.io/asset/uploads/1696244074.png",
  },
];

const BlogSlider = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false, // hide default arrows
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center flex-wrap md:flex-wrap lg:flex-nowrap lg:flex-row lg:justify-between gap-8">
          
          {/* Left Text Section */}
          <div className="w-full flex flex-col lg:w-2/5 justify-between">
            <div className="block lg:text-left text-center">
              <h2 className="text-4xl font-bold text-gray-900 leading-[3.25rem] mb-5">
                Our latest <span className=" text-primary">blogs</span>
              </h2>
              <p className="text-gray-500 mb-10 max-lg:max-w-xl max-lg:mx-auto">
                Welcome to our blog section, where knowledge meets inspiration.
                Explore insightful articles, expert tips, and the latest trends
                in our field.
              </p>
              <a
                href="#"
                className="cursor-pointer border border-gray-300 shadow-sm rounded-full py-3.5 px-7 w-52 lg:mx-0 mx-auto flex justify-center text-gray-900 font-semibold transition-all duration-300 hover:bg-gray-100"
              >
                View All
              </a>
            </div>

            {/* Slider controls BELOW View All */}
            <div className="flex items-center lg:justify-start justify-center mt-8 gap-8 mb-4">
              <button
                onClick={() => sliderRef.current?.slickPrev()}
                className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition cursor-pointer"
              >
                <IoIosArrowBack className="text-3xl text-gray-700" />
              </button>
              <button
                onClick={() => sliderRef.current?.slickNext()}
                className="w-12 h-12 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition cursor-pointer"
              >
                <IoIosArrowForward className="text-3xl text-gray-700" />
              </button>
            </div>
          </div>

          {/* Slider Section */}
          <div className="w-full lg:w-3/5">
            <Slider ref={sliderRef} {...settings}>
              {blogData.map((blog) => (
                <div key={blog.id} className="px-3">
                  <div className="flex items-center mb-9">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="rounded-2xl w-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl text-gray-900 font-medium leading-8 mb-4 hover:text-indigo-600 transition">
                    {blog.title}
                  </h3>
                  <p className="text-gray-500 leading-6 transition-all duration-500 mb-8">
                    {blog.description}
                  </p>
                  <Link
                    href="#"
                    className="cursor-pointer flex items-center gap-2 text-lg text-primary font-semibold"
                  >
                    Read more
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSlider;
