"use client";

import React from "react";
import FilterForm from "../forms/FilterForm";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import { FaFilter } from "react-icons/fa6";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function FilteringSection() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // compute active filters count
  const region = searchParams.get("region");
  const ranking = searchParams.get("ranking");
  const sort = searchParams.get("sort");
  const minRange = searchParams.get("minRange");
  const maxRange = searchParams.get("maxRange");

  const active = [region, ranking, sort, minRange, maxRange].filter(
    (v) => v && v !== "all",
  );
  const activeCount = active.length;

  const handleClear = () => {
    router.push(pathname);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div
          className="relative p-1 hover:bg-gray-300 rounded-full cursor-pointer transition"
          title="filtering modal"
        >
          <HiMiniAdjustmentsHorizontal />
          {activeCount > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold leading-none text-white bg-rose-600 rounded-full">
              {activeCount}
            </span>
          )}
        </div>
      </DialogTrigger>

      <DialogContent className="md:max-w-2xl bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-2 w-full">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary text-white rounded-full">
                <FaFilter />
              </div>
              <span>Filter Universities</span>
            </div>
            {activeCount > 0 && (
              <div>
                <button
                  onClick={handleClear}
                  className="text-sm text-rose-600 hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </DialogTitle>
        </DialogHeader>

        {/* form */}
        <FilterForm />
      </DialogContent>
    </Dialog>
  );
}
