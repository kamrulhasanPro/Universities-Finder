"use client";

import React, { createContext, useContext, useState } from "react";
import { University } from "@/types/type";

interface CompareContextType {
  selected: University[];
  addUniversity: (university: University) => void;
  removeUniversity: (universityName: string) => void;
  clearSelected: () => void;
  isSelected: (universityName: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selected, setSelected] = useState<University[]>([]);

  const addUniversity = (university: University) => {
    // Allow max 2 universities for comparison
    if (selected.length < 2) {
      setSelected([...selected, university]);
    }
  };

  const removeUniversity = (universityName: string) => {
    setSelected(selected.filter((u) => u.name !== universityName));
  };

  const clearSelected = () => {
    setSelected([]);
  };

  const isSelected = (universityName: string) =>
    selected.some((u) => u.name === universityName);

  return (
    <CompareContext.Provider
      value={{
        selected,
        addUniversity,
        removeUniversity,
        clearSelected,
        isSelected,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
};
