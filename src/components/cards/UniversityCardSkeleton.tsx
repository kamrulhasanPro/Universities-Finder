"use client";

import React from "react";

const UniversityCardSkeleton = () => {
  return (
    <div className="rounded-xl bg-[#f4f8ff] animate-pulse transition shadow-sm p-2 flex flex-col">
      <div className="flex gap-2 grow">
        <div className="w-12 h-12 bg-gray-300 rounded-xl" />
        <div className="flex flex-col justify-center space-y-1">
          <div className="w-32 h-4 bg-gray-300 rounded" />
          <div className="w-24 h-3 bg-gray-300 rounded" />
        </div>
      </div>

      <div className="space-y-2 mt-3">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded" />
            <div className="w-20 h-3 bg-gray-300 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded" />
            <div className="w-24 h-3 bg-gray-300 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-300 rounded" />
            <div className="w-16 h-3 bg-gray-300 rounded" />
          </div>
        </div>
        <div className="flex gap-2 justify-between items-center w-full">
          <div className="flex-1 h-8 bg-gray-300 rounded" />
          <div className="flex-1 h-8 bg-gray-300 rounded" />
        </div>
      </div>
    </div>
  );
};

export default UniversityCardSkeleton;
