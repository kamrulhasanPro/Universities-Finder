"use client";

import React, { useState } from "react";
import Image from "next/image";
import { University } from "@/types/type";
import {
  FaUniversity,
  FaMoneyBillWave,
  FaTrophy,
  FaCheck,
} from "react-icons/fa";
import { Button } from "../ui/button";
import { useCompare } from "@/context/CompareContext";
import UniversityDetailsModal from "@/components/modals/UniversityDetailsModal";

type Props = {
  university: University;
};

export default function UniversityCard({ university }: Props) {
  const [showDetails, setShowDetails] = useState(false);
  const { selected, addUniversity, removeUniversity, isSelected } =
    useCompare();
  const isUniversitySelected = isSelected(university.name);
  const isSelectionFull = selected.length >= 2 && !isUniversitySelected;

  const handleSelectToggle = () => {
    if (isUniversitySelected) {
      removeUniversity(university.name);
    } else {
      addUniversity(university);
    }
  };

  return (
    <div
      role="article"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && university._id) {
          setShowDetails(true);
        }
      }}
      className={`rounded-xl transform transition-transform duration-200 shadow-sm hover:shadow-md hover:scale-105 focus:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300 p-3 flex flex-col h-full ${
        isUniversitySelected
          ? "bg-green-100 border-2 border-green-500"
          : "bg-[#f4f8ff] hover:bg-gray-200 border-2 border-transparent"
      }`}
    >
      {/* Image */}
      <div className="flex gap-2 grow items-start">
        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 relative">
          <Image
            // src={
            //   // university.image ||
            //   "https://cdn.brandfetch.io/idgP1KuU-N/w/800/h/949/theme/dark/symbol.png?c=1dxbfHSJFAPEGdCLU4o5B"
            // }
            src="https://cdn.brandfetch.io/idgP1KuU-N/w/800/h/949/theme/dark/symbol.png?c=1dxbfHSJFAPEGdCLU4o5B"
            alt={`${university.name} campus`}
            width={48}
            height={48}
            className="object-cover"
          />
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold">{university.name}</h2>
          <p className="text-sm text-gray-600">
            {university.city}, {university.country}
          </p>
        </div>

        {isUniversitySelected && (
          <div className="flex items-start">
            <div className="bg-green-500 text-white rounded-full p-1">
              <FaCheck size={12} />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="mt-3 space-y-2 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <FaUniversity className="text-blue-600" />
            <span>
              <strong>Type:</strong> {university.type}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaMoneyBillWave className="text-green-600" />
            <span>
              <strong>Tuition:</strong> $
              {university.tuitionFee.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaTrophy className="text-yellow-500" />
            <span>
              <strong>Ranking:</strong> #{university.ranking}
            </span>
          </div>
        </div>
        <div className="flex gap-2  justify-between items-center w-full">
          <Button
            className="flex-1 cursor-pointer"
            variant="outline"
            aria-label={`View details for ${university.name}`}
            onClick={() => {
              if (university._id) {
                setShowDetails(true);
              }
            }}
          >
            Details
          </Button>
          <Button
            className={`flex-1 transition ${
              isUniversitySelected
                ? "bg-green-600 hover:bg-green-700 text-white"
                : isSelectionFull
                  ? "bg-gray-400 cursor-not-allowed text-gray-200"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
            } cursor-pointer`}
            onClick={handleSelectToggle}
            disabled={isSelectionFull}
          >
            {isUniversitySelected
              ? "Selected"
              : isSelectionFull
                ? "Max 2"
                : "Select"}
          </Button>
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && university._id && (
        <UniversityDetailsModal
          universityId={university._id}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
}
