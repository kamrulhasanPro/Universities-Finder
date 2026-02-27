"use client";

import React from "react";
import { University } from "@/types/type";
import {
  FaTimes,
  FaUniversity,
  FaMoneyBillWave,
  FaTrophy,
  FaCalendarAlt,
  FaLanguage,
  FaGift,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface CompareModalProps {
  universities: University[];
  onClose: () => void;
}

export default function CompareModal({
  universities,
  onClose,
}: CompareModalProps) {
  if (universities.length === 0) return null;

  const [uni1, uni2] = universities;

  const comparisonRows = [
    {
      label: "Type",
      icon: <FaUniversity className="text-blue-600" />,
      value1: uni1.type,
      value2: uni2?.type,
    },
    {
      label: "Tuition Fee",
      icon: <FaMoneyBillWave className="text-green-600" />,
      value1: `$${uni1.tuitionFee.toLocaleString()}`,
      value2: `$${uni2?.tuitionFee.toLocaleString()}`,
    },
    {
      label: "World Ranking",
      icon: <FaTrophy className="text-yellow-500" />,
      value1: `#${uni1.ranking}`,
      value2: `#${uni2?.ranking}`,
    },
    {
      label: "Established Year",
      icon: <FaCalendarAlt className="text-purple-600" />,
      value1: uni1.establishedYear,
      value2: uni2?.establishedYear,
    },
    {
      label: "IELTS Requirement",
      icon: <FaLanguage className="text-indigo-600" />,
      value1: `${uni1.ieltsRequirement}+`,
      value2: `${uni2?.ieltsRequirement}+`,
    },
    {
      label: "Scholarship Available",
      icon: <FaGift className="text-pink-500" />,
      value1: uni1.scholarshipAvailable ? "Yes" : "No",
      value2: uni2?.scholarshipAvailable ? "Yes" : "No",
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/20 bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold">Compare Universities</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-red-400 hover:bg-opacity-20 p-2 rounded-full transition cursor-pointer"
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Comparison Content */}
        <div className="p-8">
          {/* University Headers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {universities.map((uni, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200"
              >
                <div className="flex flex-wrap items-start gap-4">
                  <img
                    src="https://cdn.brandfetch.io/idgP1KuU-N/w/800/h/949/theme/dark/symbol.png?c=1dxbfHSJFAPEGdCLU4o5B"
                    alt={uni.name}
                    className="w-16 h-16 rounded-lg"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      {uni.name}
                    </h3>
                    <p className="text-gray-600">
                      {uni.city}, {uni.country}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-3 gap-4 p-6 ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                } border-b border-gray-200 last:border-b-0`}
              >
                <div className="flex items-center gap-3 font-semibold text-gray-700">
                  {row.icon}
                  <span>{row.label}</span>
                </div>
                <div className="flex items-center justify-center p-4 bg-blue-100 rounded-lg">
                  <span className="text-gray-800 font-semibold">
                    {row.value1}
                  </span>
                </div>
                {uni2 ? (
                  <div className="flex items-center justify-center p-4 bg-purple-100 rounded-lg">
                    <span className="text-gray-800 font-semibold">
                      {row.value2}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center p-4 bg-gray-200 rounded-lg">
                    <span className="text-gray-500 italic">
                      No university selected
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 px-8 py-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="px-6 py-2 rounded-lg cursor-pointer hover:bg-red-400"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
