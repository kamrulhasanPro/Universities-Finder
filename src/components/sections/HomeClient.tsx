"use client";

import React, { useState } from "react";
import { useCompare } from "@/context/CompareContext";
import CompareModal from "@/components/modals/CompareModal";
import { Button } from "@/components/ui/button";
import { FaExchangeAlt } from "react-icons/fa";

interface HomeClientProps {
  children: React.ReactNode;
}

export default function HomeClient({ children }: HomeClientProps) {
  const { selected, clearSelected } = useCompare();
  const [showCompareModal, setShowCompareModal] = useState(false);

  const handleOpenCompare = () => {
    if (selected.length > 0) {
      setShowCompareModal(true);
    }
  };

  const handleCloseCompare = () => {
    setShowCompareModal(false);
  };

  return (
    <>
      {/* Floating Compare Button */}
      {selected.length > 0 && (
        <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-3">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-6 py-3 shadow-lg font-semibold flex items-center gap-2">
            <FaExchangeAlt />
            {selected.length} Selected
          </div>
          <Button
            onClick={handleOpenCompare}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-6 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer"
          >
            Compare {selected.length} University
            {selected.length > 1 ? "ies" : ""}
          </Button>
          <Button
            onClick={clearSelected}
            variant="destructive"
            className="px-8 py-6 rounded-full text-lg font-bold shadow-lg cursor-pointer"
          >
            Clear
          </Button>
        </div>
      )}

      {/* Page Content */}
      {children}

      {/* Compare Modal */}
      {showCompareModal && (
        <CompareModal universities={selected} onClose={handleCloseCompare} />
      )}
    </>
  );
}
