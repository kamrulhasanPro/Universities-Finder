"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const SearchInput = () => {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const [searchUniversity, setSearchUniversity] = useState("");
  const router = useRouter();
  if (!searchUniversity) {
    // router.push(`?search=${encodeURIComponent(value)}`);
  }

  const handleSearch = (e) => {
    e.preventDefault();
    const value = e.target.search.value;

    router.push(`?search=${encodeURIComponent(value)}`);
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
