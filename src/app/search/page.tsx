// import { fetchMedicinesApi } from '@/features/medicines/medicinesApi';
// import SearchClient from './SearchClient';
// import { Metadata } from 'next';

// export const dynamic = 'force-dynamic'; // for SSR

// export async function generateMetadata({ searchParams }: any): Promise<Metadata> {
//   const term = searchParams.term || 'Medicines';
//   return {
//     title: `${term} - Search Results | MediStore`,
//     description: `Find ${term} and other health products at the best price.`,
//   };
// }

// export default async function SearchPage({ searchParams }: any) {
//   const term = searchParams.term || '';
//   const initialData = await fetchMedicinesApi({ search_term: term, limit: 10, offset: 0 });

//   return (
//     <main className="max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-xl font-semibold mb-4">Search results for "{term}"</h1>
//       <SearchClient initialData={initialData} searchTerm={term} />
//     </main>
//   );
// }


/////////////working code 
// import SearchError from "./SearchError";
// import SearchClient, { ResultType } from "./SearchClient";
// import { FetchMedicinesParams } from "@/features/medicines/medicinesApi";

// export default async function SearchPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ term?: string }>;
// }) {
//   const params = await searchParams;
//   const term = params.term?.trim() || "";

//   try {
//     if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
//       throw new Error("API base URL is not set");
//     }

//     // Build query
//     const queryParams: FetchMedicinesParams = {
//       limit: 10,
//       offset: 0,
//       search_term: term,
//     };
//     const query = new URLSearchParams(queryParams as any).toString();

//     // ✅ Direct API call (SSR-safe)
//     const res = await fetch(
//       `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/medicine?${query}`,
//       {
//         cache: "no-store", // ensures always fresh results
//         next: { revalidate: 0 },
//       }
//     );

//     if (!res.ok) {
//       console.error("❌ Search API Error:", res.status, await res.text());
//       throw new Error("Failed to fetch");
//     }

//     const data = await res.json();
//     const medicines = data?.data?.medicines ?? data?.results ?? [];
//     (console.log(medicines))
//     // ✅ No result case
//     if (!medicines.length) {
//       return <SearchError message={`No results found for "${term}"`} />;
//     }

//     // ✅ Normalize data
//     const results: ResultType[] = medicines.map((item: any) => ({
//       id: item.id,
//       product_name: item.product_name,
//       sale_price: Number(item.sale_price ?? item.mrp ?? 0),
//       images: item.images ?? [],
//       slug: item.slug,
//     }));

//     // ✅ Important: key={term} → auto re-render when term changes
//     return <SearchClient key={term} initialData={results} term={term} />;
//   } catch (err) {
//     console.error("Search error:", err);
//     return <SearchError message="Failed to load search results." />;
//   }
// }



// import SearchError from "./SearchError";
// import SearchClient, { ResultType } from "./SearchClient";
// import { FetchMedicinesParams } from "@/features/medicines/medicinesApi";

// export default async function SearchPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ term?: string }>;
// }) {
//   const params = await searchParams;
//   const term = params.term?.trim() || "";

//   try {
//     const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
//     if (!BASE_URL) throw new Error("API base URL not set");

//     // 1️⃣ Fetch the searched product
//     const searchQuery = new URLSearchParams({
//       limit: "1",
//       offset: "0",
//       search_term: term,
//     }).toString();

//     const res = await fetch(`${BASE_URL}/api/v1/medicine?${searchQuery}`, {
//       cache: "no-store",
//       next: { revalidate: 0 },
//     });

//     if (!res.ok) {
//       console.error("Search API error:", res.status, await res.text());
//       throw new Error("Failed to fetch main product");
//     }

//     const data = await res.json();
//     const mainProduct = data?.data?.medicines?.[0] ?? data?.results?.[0];
//     if (!mainProduct) {
//       return <SearchError message={`No results found for "${term}"`} />;
//     }

//     // 2️⃣ Extract category and subcategory
//     const categoryId = mainProduct.category_id || mainProduct.categoryIds?.[0];
//     const subCategoryId =
//       mainProduct.sub_category_id || mainProduct.subCategoryIds?.[0];

//     // 3️⃣ Fetch related products (skip the same one)
//     let related: any[] = [];
//     if (categoryId || subCategoryId) {
//       const relatedQuery = new URLSearchParams({
//         limit: "8",
//         offset: "0",
//         ...(categoryId ? { categoryIds: categoryId } : {}),
//         ...(subCategoryId ? { subCategoryIds: subCategoryId } : {}),
//       }).toString();

//       const relatedRes = await fetch(
//         `${BASE_URL}/api/v1/medicine?${relatedQuery}`,
//         {
//           cache: "no-store",
//           next: { revalidate: 0 },
//         }
//       );

//       if (relatedRes.ok) {
//         const relatedData = await relatedRes.json();
//         related = relatedData?.data?.medicines ?? relatedData?.results ?? [];
//         // remove duplicate of main product if same ID
//         related = related.filter((r: any) => r.id !== mainProduct.id);
//       }
//     }

//     // 4️⃣ Merge main + related products
//     const allMedicines = [mainProduct, ...related];

//     // 5️⃣ Normalize data for SearchClient
//     const results: ResultType[] = allMedicines.map((item: any) => ({
//       id: item.id,
//       product_name: item.product_name,
//       sale_price: Number(item.sale_price ?? item.mrp ?? 0),
//       images: item.images ?? [],
//       slug: item.slug,
//     }));

//     // 6️⃣ Render client component (auto-refresh on term change)
//     return <SearchClient key={term} initialData={results} term={term} />;
//   } catch (err) {
//     console.error("Search error:", err);
//     return <SearchError message="Failed to load search results." />;
//   }
// }
import SearchClient from "@/app/search/SearchClient";
import SearchError from "@/app/search/SearchError";

/**
 * Server Component for the search results page.
 * Fetches the first page of medicines matching the given search term,
 * then hydrates SearchClient (a client component) for pagination or lazy loading.
 */
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  // ✅ Await searchParams (Next.js requires this if it's a Promise)
  const params = await searchParams;
  const term = params.term?.trim() || "";

  try {
    const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!BASE_URL) throw new Error("API base URL not configured");

    // Fetch the first batch of results
    const res = await fetch(
      `${BASE_URL}/api/v1/medicine?limit=25&offset=0&search_term=${encodeURIComponent(term)}`,
      {
        cache: "no-store", // disable caching to always get fresh results
      }
    );

    if (!res.ok) throw new Error(`Failed to fetch results: ${res.status}`);

    const data = await res.json();
    const medicines = data?.data?.medicines || [];
    const totalCount = data?.data?.total_count || 0;

    // If no medicines found
    if (!medicines.length) {
      return <SearchError message={`No results found for "${term}"`} />;
    }

    // Pass data to the client-side component
    return (
      <SearchClient
        initialData={medicines}
        totalCount={totalCount}
        term={term}
      />
    );
  } catch (error) {
    console.error("Search page error:", error);
    return <SearchError message="Failed to load search results." />;
  }
}
