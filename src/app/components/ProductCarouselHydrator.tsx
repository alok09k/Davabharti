"use client";
import { useState, useEffect } from "react";
import ProductCarouselClient from "./ProductCarouselClient";

interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
}

export default function ProductCarouselHydrator({ products }: { products: any }) {
  const [hydrated, setHydrated] = useState(false);
 console.log(products)
  useEffect(() => setHydrated(true), []);

  if (!hydrated) return null; // hides SSR grid takeover until client mounts

  return <ProductCarouselClient products={products} />;
}
