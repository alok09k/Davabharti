// src/app/page.tsx
import React from "react";
import type { Metadata } from "next";
import HeroClient from "@/app/components/HeroClient";
import FeatureSection from "@/app/components/FeatureSection";
import FeatureMobileCarouselClient from "@/app/components/FeatureMobileCarouselClient";
import ConsultationCards from "@/app/components/ConsultationCards";
import ProductCarouselClient from "@/app/components/ProductCarouselClient";
import ProductCard from "./components/ProductCard";
import ProductCarouselHydrator from "./components/ProductCarouselHydrator";

// Static product list (used server-side for SEO fallback)
// In real app replace with server fetch (fetch(url, { next: { revalidate: 60 } }))
const PRODUCTS = [
  { id: 1, name: "Face cream", price: 100, description: "Orange & Aloe Vera", image: "https://pagedone.io/asset/uploads/1700726158.png" },
  { id: 2, name: "Plastic bottle", price: 40, description: "Black color", image: "https://pagedone.io/asset/uploads/1700726174.png" },
  { id: 3, name: "Men cream", price: 100, description: "Aloe Vera and Neem", image: "https://pagedone.io/asset/uploads/1700726191.png" },
  { id: 4, name: "Cold Perfume", price: 100, description: "White perfume", image: "https://pagedone.io/asset/uploads/1700726207.png" },
  // { id: 5, name: "Luxury Soap", price: 20, description: "Lavender fragrance", image: "https://pagedone.io/asset/uploads/1700726210.png" },
  // { id: 6, name: "Hair Oil", price: 15, description: "Coconut & Almond", image: "https://pagedone.io/asset/uploads/1700726222.png" },
  // { id: 7, name: "Shampoo", price: 25, description: "Herbal extracts", image: "https://pagedone.io/asset/uploads/1700726234.png" },
  // { id: 8, name: "Body Lotion", price: 30, description: "Moisturizing Aloe", image: "https://pagedone.io/asset/uploads/1700726248.png" },
];

export const metadata: Metadata = {
  title: "MedShop — Buy Medicines & Health Products Online",
  description: "Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.",
};

export default  function Home() {
  
  // Page is server-rendered -> good for SEO.
  // Interactive carousels are mounted client-side below.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "MedShop",
    "url": "https://yourdomain.example",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://yourdomain.example/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const productsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "url": `https://yourdomain.example/product/${p.id}`,
      "name": p.name,
    })),
  };

  return (
    <main>
      {/* JSON-LD for site & product list */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />

      {/* Hero: client carousel for visual impact */}
      <header aria-label="Homepage hero">
        <HeroClient />
      </header>

      {/* Feature / promo section (server-rendered; good for SEO) */}
      <FeatureSection />

      {/* Mobile-only carousel implemented as client component */}
      <div aria-hidden={false}>
        <FeatureMobileCarouselClient />
      </div>

      {/* Services / Consultation cards */}
      <section aria-labelledby="consultations-heading" className="mt-6">
        <h2 id="consultations-heading" className="sr-only">Consultations and services</h2>
        <ConsultationCards />
      </section>

      {/* Product area:
          - Server-rendered product grid fallback for crawlers.
          - Client carousel hydrates for users with JS (ProductCarouselClient).
       */}
      <section aria-labelledby="product-list-heading" className="prose-container py-10">
        <h2 id="product-list-heading" className="text-3xl font-semibold mb-6">Product list</h2>

        {/* Server-rendered fallback grid (SEO) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 ssr-grid" role="list">
          {PRODUCTS.map((p) => (
            <article key={p.id} role="listitem" className="bg-white p-4 rounded-md shadow-sm">
              <a href={`/product/${p.id}`} aria-label={p.name}>
                <img src={p.image} alt={p.name} className="w-full aspect-square object-cover rounded-md" />
                <h3 className="mt-3 text-lg font-medium">{p.name}</h3>
                <p className="text-sm text-muted">{p.description}</p>
                <div className="mt-2 font-semibold">₹{p.price}</div>
                
              </a>
            </article>
          ))}
        </div>

        {/* Client carousel (hydrates and replaces/augments UI) */}
        <div aria-live="polite">
          <ProductCarouselClient initialProducts={PRODUCTS} />
        </div>
      </section>
      
    </main>
  );
}
