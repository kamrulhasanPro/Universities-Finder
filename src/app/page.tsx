import { GetUniversities } from "@/actions/Universities";
import UniversityCard from "@/components/cards/UniversityCard";
import { University } from "@/types/type";
import Image from "next/image";

export default async function Home() {
  const universities: University[] = await GetUniversities();
  // console.log(universities);
  return (
    <>
      <div
        className="bg-white h-full max-h-[calc(100vh-110px)] rounded-2xl shadow-xl border-white border-[16px] overflow-y-auto [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-thumb]:bg-gray-300 
            [&::-webkit-scrollbar-thumb]:rounded-full"
      >
        {/* all universities */}
        <section className="grid grid-cols-3 gap-4">
          {universities.map((university, i) => (
            <UniversityCard university={university} key={i} />
          ))}
        </section>
      </div>
    </>
  );
}
