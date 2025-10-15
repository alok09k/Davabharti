"use client";
import { useEffect, useRef, useState } from "react";
import SearchError from "./SearchError";
import SearchResultCard from "./components/SearchResultCard";

export interface ResultType {
  id: string;
  product_name: string;
  sale_price: number;
  images?: string[];
  slug?: string;
}

interface SearchClientProps {
  initialData: ResultType[];
  term: string;
}

export default function SearchClient({ initialData, term }: SearchClientProps) {
  const [results, setResults] = useState<ResultType[]>(initialData);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const first = entries[0];
      if (first.isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });

    const current = loaderRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
      observer.disconnect(); // ✅ no null return
    };
  }, [hasMore]);

  // Fetch next page
  useEffect(() => {
    if (page === 1) return;

    const fetchMore = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/medicine?offset=${page}&limit=25&search_term=${term}`);
        if (!res.ok) throw new Error("Failed to load more results");

        const data = await res.json();
        if (!data.results?.length) {
          setHasMore(false);
          return;
        }
        setResults((prev) => [...prev, ...data.results]);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchMore();
  }, [page, term]);

  if (error) return <SearchError message={error} />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
     {results.map((item) => (
  <SearchResultCard key={item.id} medicine={item} />
))}

      {hasMore && <div ref={loaderRef} className="h-10" />}
    </div>
  );
}

