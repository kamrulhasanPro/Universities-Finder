import { GetUniversities } from "@/actions/Universities";
import UniversityCard from "@/components/cards/UniversityCard";
import { University } from "@/types/type";
import Image from "next/image";

export default async function Home() {
  const universities: University[] = await GetUniversities();
  console.log(universities);
  return (
    <>
      <div className="bg-white h-full max-h-[calc(100vh-110px)] rounded-2xl shadow-xl p-4 overflow-auto">
        {/* all universities */}
        <section className="grid grid-cols-3 gap-4">
          {universities.map((university, i) => (
            <UniversityCard university={university} key={i}/>
          ))}
        </section>
      </div>
    </>
  );
}
