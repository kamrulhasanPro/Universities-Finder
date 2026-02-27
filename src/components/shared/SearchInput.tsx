"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";

const SearchInput = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const [searchUniversity, setSearchUniversity] = useState("");
  const router = useRouter();
  if (!searchUniversity) {
    // router.push(`?search=${encodeURIComponent(value)}`);
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement & { search: { value: string } };
    const value = form.search.value;
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    router.push(`?${params.toString()}`);
  };
  return (
    <form onSubmit={handleSearch} className="w-full">
      <input
        type="search"
        name="search"
        defaultValue={search}
        onChange={(e) => setSearchUniversity(e.target.value)}
        placeholder="Search..."
        className="outline-none w-full"
      />
    </form>
  );
};

export default SearchInput;
