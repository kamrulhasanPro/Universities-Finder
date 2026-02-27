import React from "react";
import UniversityCardSkeleton from "@/components/cards/UniversityCardSkeleton";

export default function Loading() {
  const skeletons = Array.from({ length: 6 }, (_, i) => (
    <UniversityCardSkeleton key={i} />
  ));

  return (
    <div
      className="bg-white h-full max-h-[calc(100vh-110px)] rounded-2xl shadow-xl border-white border-16 overflow-y-auto [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-thumb]:bg-gray-300 
            [&::-webkit-scrollbar-thumb]:rounded-full"
    >
      <section className="grid grid-cols-3 gap-4">{skeletons}</section>
    </div>
  );
}
