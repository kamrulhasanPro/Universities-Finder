"use client";

import Image from "next/image";
import { University } from "@/types/type";
import {
  FaUniversity,
  FaMoneyBillWave,
  FaTrophy,
  FaCalendarAlt,
  FaLanguage,
  FaGift,
} from "react-icons/fa";

type Props = {
  university: University;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: (university: University) => void;
};

export default function UniversityCard({
  university,
  selected,
  disabled,
  onSelect,
}: Props) {
  return (
    <div className="rounded-xl bg-[#f4f8ff] hover:bg-gray-200 transition shadow-sm hover:shadow-md transition p-2 flex flex-col">
      {/* Image */}
      <div className="flex gap-2 grow">
        <img
          //   src={university.image}
          src={
            "https://cdn.brandfetch.io/idgP1KuU-N/w/800/h/949/theme/dark/symbol.png?c=1dxbfHSJFAPEGdCLU4o5B"
          }
          alt={`${university.name} campus`}
          height={48}
          width={48}
          className="w-12 h-12 rounded-xl"
        />

        <div>
          <h2 className="text-lg font-semibold">{university.name}</h2>
          <p className="text-sm text-gray-600">
            {university.city}, {university.country}
          </p>
        </div>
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
          {/* 
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-purple-600" />
            <span>
              <strong>Established:</strong> {university.establishedYear}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaLanguage className="text-indigo-600" />
            <span>
              <strong>IELTS:</strong> {university.ieltsRequirement}+
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaGift
              className={
                university.scholarshipAvailable
                  ? "text-green-600"
                  : "text-gray-400"
              }
            />
            <span>
              <strong>Scholarship:</strong>{" "}
              {university.scholarshipAvailable ? "Available" : "Not Available"}
            </span>
          </div> */}
        </div>
        <div className="flex gap-2">
          <button
            className={`w-full rounded-lg px-4 py-2 text-sm font-medium transition
            ${
              selected
                ? "bg-green-600 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
          `}
          >
            See Details
          </button>
          <button className={`w-full  rounded-lg px-4 py-2 text-sm font-medium transition
            ${
              selected
                ? "bg-green-600 text-white"
                : "bg-blue-200 text-gray-400 hover:bg-blue-700"
            }
          `}>Select</button>
        </div>

        {/* Compare Button */}
        {/* <button
          disabled={disabled}
          onClick={() => onSelect(university)}
          className={`w-full mt-3 rounded-lg px-4 py-2 text-sm font-medium transition
            ${
              selected
                ? "bg-green-600 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
            ${disabled && !selected ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          {selected ? "Selected for Compare" : "Select to Compare"}
        </button> */}
      </div>
    </div>
  );
}
