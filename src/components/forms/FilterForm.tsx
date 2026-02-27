"use client";
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogClose, DialogFooter } from "../ui/dialog";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const FilterForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const regionParam = searchParams.get("region") || "all";
  const rankingParam = searchParams.get("ranking") || "all";
  const sortParam = searchParams.get("sort") || "";
  const minRangeParam = searchParams.get("minRange") || "";
  const maxRangeParam = searchParams.get("maxRange") || "";
  const pathName = usePathname();
  const formRef = useRef<HTMLFormElement | null>(null);
  const regions = [
    "North America",
    "Europe",
    "Asia",
    "Oceania",
    "Middle East",
    "Africa",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    const form = e.target as HTMLFormElement & {
      region: { value: string };
      rank: { value: string };
      sort: { value: string };
      minRange: { value: string };
      maxRange: { value: string };
    };

    const region = form.region.value;
    const ranking = form.rank.value;
    const sort = form.sort.value;
    const minRange = form.minRange.value;
    const maxRange = form.maxRange.value;

    if (region === "all" || !ranking) {
      params.delete("region");
    } else {
      params.set("region", region);
    }

    if (ranking === "all" || !ranking) {
      params.delete("ranking");
    } else {
      params.set("ranking", ranking);
    }

    if (sort === "all" || !sort) {
      params.delete("sort");
    } else {
      params.set("sort", sort);
    }

    if (minRange) {
      params.set("minRange", minRange);
    } else {
      params.delete("minRange");
    }

    if (maxRange) {
      params.set("maxRange", maxRange);
    } else {
      params.delete("maxRange");
    }

    router.push(`?${params.toString()}`);

    console.log({ region, ranking, sort, minRange, maxRange });
  };

  const handleReset = () => {
    formRef.current?.reset();
    router.push(pathName);
  };
  return (
    <>
      {/* compute active filters from current params */}
      {/** active filters badges and quick clear appear when any filter is set */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
        {(() => {
          const active: Array<string> = [];
          if (regionParam && regionParam !== "all")
            active.push(`Region: ${regionParam}`);
          if (rankingParam && rankingParam !== "all")
            active.push(`Ranking: Top ${rankingParam}`);
          if (sortParam) active.push(`Sort: ${sortParam}`);
          if (minRangeParam) active.push(`Min: $${minRangeParam}`);
          if (maxRangeParam) active.push(`Max: $${maxRangeParam}`);

          if (active.length === 0) return null;

          return (
            <div className="flex items-center gap-2 mb-2">
              <div className="flex-1 flex flex-wrap gap-2">
                {active.map((label, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm border border-indigo-100"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div>
                <Button
                  variant="ghost"
                  onClick={handleReset}
                  className="text-sm"
                >
                  Clear All
                </Button>
              </div>
            </div>
          );
        })()}
        {/* region & ranking */}
        <div className="flex gap-2">
          {/* Region */}
          <Field>
            <Label>Region</Label>
            <Select name="region" defaultValue={regionParam}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Region" />
              </SelectTrigger>
              <SelectContent>
                <>
                  <SelectItem value="all">All Region</SelectItem>
                  {regions.map((r, i) => (
                    <SelectItem key={i} value={r.toLowerCase()}>
                      {r}
                    </SelectItem>
                  ))}
                </>
              </SelectContent>
            </Select>
          </Field>

          {/* World Ranking */}
          <Field>
            <Label>World Ranking</Label>
            <Select name="rank" defaultValue={rankingParam}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Ranking" />
              </SelectTrigger>
              <SelectContent>
                <>
                  <SelectItem value="all">All Ranking</SelectItem>
                  <SelectItem value="10">Top 10</SelectItem>
                  <SelectItem value="30">Top 30</SelectItem>
                  <SelectItem value="50">Top 50</SelectItem>
                </>
              </SelectContent>
            </Select>
          </Field>
        </div>

        {/* tuition range */}
        <div className="flex gap-2">
          {/* tuition range */}
          <Field className="flex-1">
            <Label>Tuition Range (USD/year)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Min"
                name="minRange"
                defaultValue={minRangeParam}
              />
              <Input
                type="number"
                placeholder="Max"
                name="maxRange"
                defaultValue={maxRangeParam}
              />
            </div>
          </Field>

          {/* sort result */}
          <Field className="flex-1">
            <Label>Sort</Label>
            <Select name="sort" defaultValue={sortParam}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sorting" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="ranking">Ranking</SelectItem>
                  <SelectItem value="tuitionFee">Tuition Fee</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="establish">Establish</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline" type="reset" onClick={handleReset}>
            Reset
          </Button>

          <DialogClose>
            <Button type="submit">Search Filtering</Button>
          </DialogClose>
        </DialogFooter>
      </form>
    </>
  );
};

export default FilterForm;
