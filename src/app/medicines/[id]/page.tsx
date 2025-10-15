'use client';
import { Fragment, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AiOutlineShoppingCart } from 'react-icons/ai';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from '@headlessui/react';
import {
  Bars3Icon,
  HeartIcon,
  MagnifyingGlassIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  UserIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/20/solid';
import { fetchMedicineById } from '@/features/medicines/medicinesThunks';
import { ChevronDownIcon } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import MedicineInfoCard from '../components/MedicineInfoCard';
import Faq from '../components/Faq';
import ShimmerMedicineDetails from '@/components/shared/shimmer/ShimmerMedicineDetails';
import { addToCart } from '@/features/cart/cartThunks';
import { useForm, Controller } from 'react-hook-form';
import { getToken } from '@/features/auth/utils/tokenManager';

const product = {
  name: 'Zip Tote Basket',
  price: '$140',
  rating: 4,
  images: [
    {
      id: 1,
      name: 'Angled view',
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-product-01.jpg',
      alt: 'Angled front view with bag zipped and handles upright.',
    },
    {
      id: 2,
      name: 'Front view',
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-product-02.jpg',
      alt: 'Front view with bag zipped and handles upright.',
    },
    {
      id: 3,
      name: 'Back view',
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-product-03.jpg',
      alt: 'Back view with bag zipped and straps hanging down.',
    },
    {
      id: 4,
      name: 'Back angle open view',
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-product-04.jpg',
      alt: 'Back angled view with bag open and handles to the side.',
    },
  ],
  colors: [
    { id: 'washed-black', name: 'Washed Black', classes: 'bg-gray-700 checked:outline-gray-700' },
    { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
    { id: 'washed-gray', name: 'Washed Gray', classes: 'bg-gray-500 checked:outline-gray-500' },
  ],
  description: `
    <p>The Zip Tote Basket is the perfect midpoint between shopping tote and comfy backpack. With convertible straps, you can hand carry, should sling, or backpack this convenient and spacious bag. The zip top and durable canvas construction keeps your goods protected for all-day use.</p>
  `,
  details: [
    {
      name: 'Features',
      items: [
        'Multiple strap configurations',
        'Spacious interior with top zip',
        'Leather handle and tabs',
        'Interior dividers',
        'Stainless strap loops',
        'Double stitched construction',
        'Water-resistant',
      ],
    },
    {
      name: 'Care',
      items: [
        'Spot clean as needed',
        'Hand wash with mild soap',
        'Machine wash interior dividers',
        'Treat handle and tabs with leather conditioner',
      ],
    },
    {
      name: 'Shipping',
      items: [
        'Free shipping on orders over $300',
        'International shipping available',
        'Expedited shipping options',
        'Signature required upon delivery',
      ],
    },
    {
      name: 'Returns',
      items: [
        'Easy return requests',
        'Pre-paid shipping label included',
        '10% restocking fee for returns',
        '60 day return window',
      ],
    },
  ],
};
const relatedProducts = [
  {
    id: 1,
    name: 'Zip Tote Basket',
    color: 'White and black',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-related-product-01.jpg',
    imageAlt:
      'Front of zip tote bag with white canvas, black canvas straps and handle, and black zipper pulls.',
    price: '$140',
  },
  {
    id: 2,
    name: 'Zip High Wall Tote',
    color: 'White and blue',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-related-product-02.jpg',
    imageAlt:
      'Front of zip tote bag with white canvas, blue canvas straps and handle, and front zipper pocket.',
    price: '$150',
  },
  {
    id: 3,
    name: 'Halfsize Tote',
    color: 'Clay',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-related-product-03.jpg',
    imageAlt: 'Front of tote with monochrome natural canvas body, straps, roll top, and handles.',
    price: '$210',
  },
  {
    id: 4,
    name: 'High Wall Tote',
    color: 'Black and orange',
    href: '#',
    imageSrc:
      'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-03-related-product-04.jpg',
    imageAlt: 'Front of zip tote bag with black canvas, black handles, and orange drawstring top.',
    price: '$210',
  },
];
const footerNavigation = {
  products: [
    { name: 'Bags', href: '#' },
    { name: 'Tees', href: '#' },
    { name: 'Objects', href: '#' },
    { name: 'Home Goods', href: '#' },
    { name: 'Accessories', href: '#' },
  ],
  company: [
    { name: 'Who we are', href: '#' },
    { name: 'Sustainability', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Privacy', href: '#' },
  ],
  customerService: [
    { name: 'Contact', href: '#' },
    { name: 'Shipping', href: '#' },
    { name: 'Returns', href: '#' },
    { name: 'Warranty', href: '#' },
    { name: 'Secure Payments', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Find a store', href: '#' },
  ],
};

const faqData = [
  {
    question: 'How can I reset my password?',
    answer:
      "Go to your account settings, click on 'Forgot Password', and follow the instructions sent to your registered email.",
  },
  {
    question: 'How do I update my billing information?',
    answer:
      "Navigate to the Billing section under your account, click 'Edit', and update your payment details securely.",
  },
  {
    question: 'How can I contact customer support?',
    answer:
      'You can reach us via our support form or email us at support@example.com for assistance.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'Go to your Account Settings > Privacy > Delete Account. Follow the confirmation steps to complete the process.',
  },
];

function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

const medicine = () => {
  const { id } = useParams(); // Extract ID from URL
  const dispatch = useAppDispatch();
  const router = useRouter();
  //   useEffect(() => {
  //     if (id) {
  //         dispatch(fetchMedicineById(id as string)); // Fetch medicine by ID
  //     }
  //   }, [id, dispatch]);

  //   const {current,loading,error} = useAppSelector((state) => state.medicines);
  //   const medicine = current
  // if (loading || !medicine) {
  //   return <ShimmerMedicineDetails/>;
  // }

  // if (error) {
  //   return <div className="text-center text-red-600 py-20">{error}</div>;
  // }

  // if (!medicine) {
  //   return <div className="text-center py-20">No medicine found.</div>;

  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      quantity: 1,
    },
  });

  const [startedFetch, setStartedFetch] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      setStartedFetch(true); // mark that fetch has started
      dispatch(fetchMedicineById(id as string));
    }
  }, [id, dispatch]);

  const { current: medicine, loading, error } = useAppSelector((state) => state.medicines);

 const cartHandler = (data) => {
  const { quantity } = data;

  if (!medicine?.id) return;

  const token = getToken(); // check if user is logged in
  

  if (!token) {
    alert('You must be logged in to add items to the cart.');
    router.push('/login'); // redirect to login page
    return;
  }

  // User is logged in → add to cart
  dispatch(
    addToCart({
      medicineId: medicine.id,
      quantity,
    })
  );
};

  // Show shimmer if fetching started or loading is true
  if (!medicine && (loading || !startedFetch)) {
    return <ShimmerMedicineDetails />;
  }

  if (error) {
    return <div className="text-center text-red-600 py-20">{error}</div>;
  }

  if (startedFetch && !medicine) {
    return <div className="text-center py-20">No medicine found.</div>;
  }

  return (
    <div className="bg-white">
      <main className="mx-auto max-w-7xl sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          {/* Product */}
          <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
            {/* Image gallery */}
            <TabGroup className="flex flex-col-reverse">
              {/* Image selector */}
              <div className="mx-auto mt-6 hidden w-full max-w-2xl sm:block lg:max-w-none">
                <TabList className="grid grid-cols-4 gap-6">
                  {product.images.map((image) => (
                    <Tab
                      key={image.id}
                      className="group relative flex h-24 cursor-pointer items-center justify-center rounded-md bg-white text-sm font-medium text-gray-900 uppercase hover:bg-gray-50 focus:ring-3 focus:ring-blue-600/50 focus:ring-offset-4 focus:outline-hidden"
                    >
                      <span className="sr-only">{image.name}</span>
                      <span className="absolute inset-0 overflow-hidden rounded-md">
                        <img alt="" src={image.src} className="size-full object-cover" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-md ring-2 ring-transparent ring-offset-2 group-data-selected:ring-blue-600"
                      />
                    </Tab>
                  ))}
                </TabList>
              </div>

              <TabPanels>
                {product.images.map((image) => (
                  <TabPanel key={image.id}>
                    <img
                      alt={image.alt}
                      src={image.src}
                      className="aspect-square w-full object-cover sm:rounded-lg"
                    />
                  </TabPanel>
                ))}
              </TabPanels>
            </TabGroup>

            {/* Product info */}
            <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
              <h1 className="text-2xl  tracking-tight text-gray-700">{medicine?.productName}</h1>

              <div className="mt-3">
                <h2 className="sr-only">Product information</h2>
                <div className="flex items-baseline space-x-3">
                  {/* Sale Price */}
                  <p className="text-2xl font-bold text-gray-600">Rs {Number(medicine?.salePrice).toFixed(2)}</p>

                  {/* Original MRP */}
                  <p className="text-xl text-gray-500 line-through">Rs {Number(medicine?.mrp).toFixed(2)}</p>

                  {/* Discount */}
                  {medicine?.mrp && medicine?.salePrice && (
                    <p className="text-lg font-medium text-green-600">
                      {Math.round(
                        ((Number(medicine.mrp) - Number(medicine.salePrice)) /
                          Number(medicine.mrp)) *
                          100
                      )}
                      % OFF
                    </p>
                  )}
                </div>

                {/* Tax info */}
                <p className="mt-1 text-sm text-gray-500">Includes all taxes</p>
              </div>

              {/* Reviews */}
              <div className="mt-3">
                <h3 className="sr-only">Reviews</h3>
                <div className="flex items-center">
                  <div className="flex items-center">
                    {[0, 1, 2, 3, 4].map((rating) => (
                      <StarIcon
                        key={rating}
                        aria-hidden="true"
                        className={classNames(
                          product.rating > rating ? 'text-primary' : 'text-gray-300',
                          'size-5 shrink-0'
                        )}
                      />
                    ))}
                  </div>
                  <p className="sr-only">{product.rating} out of 5 stars</p>
                </div>
              </div>

              <div className="mt-3 line-clamp-3">
                <h3 className="sr-only">packaging</h3>
                <div className="space-y-6 text-base text-gray-700" />
                {medicine?.packagingSize}
              </div>

              <div className="mt-3 line-clamp-3">
                <h3 className="sr-only">uses</h3>
                <div className="space-y-6 text-base text-gray-700" />
                {medicine?.usesIndications}
              </div>

              <form
                onSubmit={handleSubmit(cartHandler)}
                className="mt-6 flex items-center w-full gap-3 flex-wrap sm:flex-nowrap"
              >
                <div className="flex items-center h-10 w-24 relative">
                  <Controller
                    name="quantity"
                    control={control}
                    render={({ field }) => (
                      <select
                        {...field}
                        aria-label="Select quantity"
                        className="w-full appearance-none rounded-md bg-white py-2 pr-8 pl-3 text-base text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                      >
                        {[...Array(8)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </select>
                    )}
                  />
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 size-5 text-gray-500 sm:size-4"
                  />
                </div>

                <div className="flex-1">
                  <button
                    type="submit"
                    className="flex items-center gap-3 cursor-pointer justify-evenly rounded-md bg-primary px-4 py-2 text-base font-medium text-white"
                  >
                    <AiOutlineShoppingCart />
                    Add to bag
                  </button>
                </div>
              </form>

              <MedicineInfoCard
                returnable={medicine?.isReturnable}
                prescriptionRequired={medicine?.prescriptionRequired}
                typeOfMedicine={medicine?.typeOfMedicine}
              />
              {medicine?.description && (
                <FeatureCard heading="Description" content={medicine.description} />
              )}

              {medicine?.expertAdvice && (
                <FeatureCard heading="Expert Advice" content={medicine.expertAdvice} />
              )}

              {medicine?.howItWorks && (
                <FeatureCard heading="How it Works" content={medicine.howItWorks} />
              )}

              {medicine?.howToUse && (
                <FeatureCard heading="How to Use" content={medicine.howToUse} />
              )}
            </div>
          </div>
        </div>
      </main>
      {/* faq */}
      <Faq faqs={faqData} />
    </div>
  );
};

export default medicine;
