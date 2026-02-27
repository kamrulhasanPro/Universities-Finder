"use client";

import React, { useState, useEffect, useRef } from "react";
import { University } from "@/types/type";
import {
  FaTimes,
  FaUniversity,
  FaMoneyBillWave,
  FaTrophy,
  FaCalendarAlt,
  FaLanguage,
  FaGift,
  FaMapMarkerAlt,
  FaSpinner,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface UniversityDetailsModalProps {
  universityId: string;
  onClose: () => void;
}

export default function UniversityDetailsModal({
  universityId,
  onClose,
}: UniversityDetailsModalProps) {
  const [university, setUniversity] = useState<University | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const fetchUniversityDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/university?id=${encodeURIComponent(universityId)}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch university details");
        }

        const data = await response.json();

        if (data.result && data.result.length > 0) {
          setUniversity(data.result[0]);
        } else {
          setError("University not found");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUniversityDetails();
  }, [universityId]);

  // focus the close button on mount and allow ESC to close
  useEffect(() => {
    // focus after the component mounts
    setTimeout(() => closeBtnRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`university-details-title-${universityId}`}
      id={`university-details-${universityId}`}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        {/* Header - Gradient Background */}
        <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-6 sm:px-8 sm:py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
            <div className="flex-1">
              <h2
                className="text-2xl sm:text-4xl font-bold mb-2"
                id={`university-details-title-${universityId}`}
              >
                {loading
                  ? "Loading..."
                  : university
                    ? university.name
                    : "University Details"}
              </h2>
              <div className="flex items-center gap-2 text-blue-100 text-sm">
                <FaMapMarkerAlt size={14} />
                <span>
                  {loading ? (
                    <>
                      <FaSpinner
                        className="inline animate-spin mr-2"
                        size={12}
                      />
                      Loading location...
                    </>
                  ) : university ? (
                    `${university.city}, ${university.country}`
                  ) : (
                    "Location unavailable"
                  )}
                </span>
              </div>
            </div>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              aria-label="Close university details"
              className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition cursor-pointer self-start"
            >
              <FaTimes size={20} />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 sm:p-8">
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <FaSpinner className="text-blue-600 text-5xl animate-spin" />
              <p className="text-gray-600 text-lg">Loading details...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-400 rounded-lg p-8 text-center">
              <p className="text-red-700 text-lg font-semibold">{error}</p>
            </div>
          )}

          {!loading && university && (
            <div className="space-y-8">
              {/* University Overview Card */}
              <div className="border-2 border-gray-200 rounded-lg p-6 bg-linear-to-br from-blue-50 to-indigo-50 overflow-hidden">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-linear-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center text-white text-3xl shadow-lg">
                    <FaUniversity />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 mb-3">
                      <span className="font-semibold text-gray-800">Type:</span>{" "}
                      {university.type}
                    </p>
                    <p className="text-gray-700 mb-3">
                      <span className="font-semibold text-gray-800">
                        Region:
                      </span>{" "}
                      {university.region}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold text-gray-800">
                        Country:
                      </span>{" "}
                      {university.country}
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* World Ranking */}
                <div className="border-l-4 border-yellow-400 bg-yellow-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaTrophy className="text-yellow-500" size={20} />
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      World Ranking
                    </span>
                  </div>
                  <p className="text-4xl font-bold text-yellow-600">
                    #{university.ranking}
                  </p>
                </div>

                {/* Tuition Fee */}
                <div className="border-l-4 border-green-400 bg-green-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaMoneyBillWave className="text-green-600" size={20} />
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Tuition Fee / Year
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-green-600">
                    ${university.tuitionFee.toLocaleString()}
                  </p>
                </div>

                {/* Established Year */}
                <div className="border-l-4 border-purple-400 bg-purple-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaCalendarAlt className="text-purple-600" size={20} />
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Established
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-purple-600">
                    {university.establishedYear}
                  </p>
                </div>

                {/* IELTS Requirement */}
                <div className="border-l-4 border-indigo-400 bg-indigo-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <FaLanguage className="text-indigo-600" size={20} />
                    <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      IELTS Minimum
                    </span>
                  </div>
                  <p className="text-3xl font-bold text-indigo-600">
                    {university.ieltsRequirement}+
                  </p>
                </div>
              </div>

              {/* Scholarship Status */}
              <div className="rounded-lg overflow-hidden">
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FaGift className="text-pink-600" />
                  Scholarship Options
                </h3>
                <div
                  className={`rounded-lg p-6 text-center font-semibold text-lg transition ${
                    university.scholarshipAvailable
                      ? "bg-linear-to-r from-green-100 to-emerald-100 border-2 border-green-400 text-green-700"
                      : "bg-linear-to-r from-gray-100 to-gray-200 border-2 border-gray-400 text-gray-700"
                  }`}
                >
                  {university.scholarshipAvailable
                    ? "✓ Scholarships Available"
                    : "✗ No Scholarships Currently"}
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-linear-to-r from-blue-100 via-indigo-100 to-purple-100 border-2 border-blue-300 rounded-lg p-6">
                <p className="text-gray-800 leading-relaxed text-sm">
                  <strong className="text-blue-700">{university.name}</strong>{" "}
                  is a prestigious {university.type.toLowerCase()} university
                  established in <strong>{university.establishedYear}</strong>,
                  located in {university.city}, {university.country}. Currently
                  ranked <strong>#{university.ranking}</strong> globally, it
                  offers quality education with an annual tuition of{" "}
                  <strong>${university.tuitionFee.toLocaleString()}</strong>.
                  Applicants must achieve an IELTS score of{" "}
                  <strong>{university.ieltsRequirement}+</strong>. The
                  university
                  {university.scholarshipAvailable
                    ? " provides excellent scholarship opportunities for eligible students."
                    : " does not currently offer scholarships."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {!loading && (
          <div className="bg-gray-50 px-6 sm:px-8 py-5 flex justify-end gap-3 border-t">
            <Button
              onClick={onClose}
              className="px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
