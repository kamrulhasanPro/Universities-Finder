"use client";

import React, { useState } from "react";
import { University } from "@/types/type";
import UniversityCard from "@/components/cards/UniversityCard";
import { GetUniversities } from "@/actions/Universities";

interface UniversityGridProps {
  initialParams?: string;
  initialData?: University[];
}

const PAGE_LIMIT = 10;

export default function UniversityGrid({
  initialParams = "",
  initialData = [],
}: UniversityGridProps) {
  const [universities, setUniversities] = useState<University[]>(initialData);
  const [page, setPage] = useState(
    initialData && initialData.length ? 1 : 0, // next page index
  );
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialData.length === PAGE_LIMIT);

  // when the search parameters change (i.e. component is recreated by Next),
  // we expect this component to be remounted, so state is reset via props.
  // if you somehow re-use the same instance with a different props object,
  // you could add an effect to update state accordingly.

  const loadMore = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const skip = page * PAGE_LIMIT;
      const next = await GetUniversities(initialParams, PAGE_LIMIT, skip);
      setUniversities((prev) => [...prev, ...next]);
      setHasMore(next.length === PAGE_LIMIT);
      setPage((p) => p + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {universities.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 p-2 sm:p-4">
          {universities.map((u, i) => (
            <UniversityCard university={u} key={u._id || i} />
          ))}
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-gray-300 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L15 12 9.75 7v10z"
            />
          </svg>
          <p className="text-gray-500 text-lg">
            No universities found for that search or filters.
          </p>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center my-6">
          <button
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-400"
            onClick={loadMore}
            disabled={loading}
            aria-label="Load more universities"
          >
            {loading ? "Loading..." : "See more"}
          </button>
        </div>
      )}
    </>
  );
}
